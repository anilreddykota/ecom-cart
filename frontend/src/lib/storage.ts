import { CartItem, Product } from '@/src/types'
import { api } from './api'

const CART_STORAGE_KEY = 'nexora-cart'

interface StorageCartItem {
  id: number
  product_id: number
  quantity: number
  size?: string
  addedAt: number
  product: {
    id: number
    name: string
    price: number
    description: string
    image_url?: string
    stock: number
  }
}

class CartStorage {
  private static instance: CartStorage
  private isClient: boolean
  private initialized: boolean = false

  private constructor() {
    this.isClient = typeof window !== 'undefined'
    this.initialized = false
  }

  private async initialize() {
    if (this.isClient && !this.initialized) {
      await this.syncWithBackend()
      this.initialized = true
    }
  }

  private async syncWithBackend() {
    if (!this.isClient) return

    try {
      const { data } = await api.get<{ items: StorageCartItem[] }>('/cart')
      if (data?.items) {
        this.setStorage(data.items.map((item: StorageCartItem) => ({
          ...item,
          addedAt: Date.now()
        })))
      }
    } catch (error) {
      console.error('Failed to sync with backend:', error)
      // Fallback to local storage if backend is unavailable
    }
  }

  static getInstance(): CartStorage {
    if (!CartStorage.instance) {
      CartStorage.instance = new CartStorage()
    }
    return CartStorage.instance
  }

  private getStorage(): StorageCartItem[] {
    if (!this.isClient) return []
    const items = localStorage.getItem(CART_STORAGE_KEY)
    return items ? JSON.parse(items) : []
  }

  private setStorage(items: StorageCartItem[]): void {
    if (!this.isClient) return
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    // Dispatch storage event for cross-tab synchronization
    window.dispatchEvent(new Event('storage'))
  }

  async getItems(): Promise<CartItem[]> {
    await this.initialize()
    return this.getStorage()
  }

  async addItem(item: CartItem): Promise<void> {
    try {
      // First update backend
      await api.post('/cart', {
        productId: item.product_id,
        quantity: item.quantity
      })

      // Then update local storage
      const items = this.getStorage()
      const existingItem = items.find(i => i.product_id === item.product_id)
      
      if (existingItem) {
        existingItem.quantity += item.quantity
        this.setStorage(items)
      } else {
        const newItem: StorageCartItem = {
          ...item,
          addedAt: Date.now()
        }
        items.push(newItem)
        this.setStorage(items)
      }
    } catch (error) {
      console.error('Failed to add item to cart:', error)
      throw error
    }
  }

  async updateItemQuantity(itemId: number, quantity: number): Promise<void> {
    try {
      const items = this.getStorage()
      const item = items.find(i => i.id === itemId)
      
      if (item) {
        if (quantity <= 0) {
          await this.removeItem(itemId)
        } else {
          // Update backend first
          await api.post('/cart', {
            productId: item.product_id,
            quantity: quantity
          })

          // Then update local storage
          item.quantity = quantity
          this.setStorage(items)
        }
      }
    } catch (error) {
      console.error('Failed to update item quantity:', error)
      throw error
    }
  }

  async removeItem(itemId: number): Promise<void> {
    try {
      // Update backend first
      await api.delete(`/cart/${itemId}`)

      // Then update local storage
      const items = this.getStorage()
      const filteredItems = items.filter(i => i.id !== itemId)
      this.setStorage(filteredItems)
    } catch (error) {
      console.error('Failed to remove item from cart:', error)
      throw error
    }
  }

  async clearCart(): Promise<void> {
    try {
      // Clear backend cart
      await api.delete('/cart')

      // Clear local storage
      this.setStorage([])
    } catch (error) {
      console.error('Failed to clear cart:', error)
      throw error
    }
  }

  async getTotal(): Promise<number> {
    await this.initialize()
    return this.getStorage().reduce((total, item) => total + item.product.price * item.quantity, 0)
  }

  async getItemCount(): Promise<number> {
    await this.initialize()
    return this.getStorage().reduce((count, item) => count + item.quantity, 0)
  }
}

export const cartStorage = CartStorage.getInstance()

import { useState, useEffect } from 'react'

// Export a hook for reactive cart state
export function useCartStorage() {
  const [items, setItems] = useState<CartItem[]>([])
  const [total, setTotal] = useState(0)
  const [itemCount, setItemCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const initializeCart = async () => {
      try {
        const cartItems = await cartStorage.getItems()
        const cartTotal = await cartStorage.getTotal()
        const count = await cartStorage.getItemCount()

        if (mounted) {
          setItems(cartItems)
          setTotal(cartTotal)
          setItemCount(count)
          setIsLoading(false)
        }
      } catch (error) {
        console.error('Failed to initialize cart:', error)
        if (mounted) {
          setIsLoading(false)
        }
      }
    }

    initializeCart()

    const handleStorageChange = async () => {
      if (mounted) {
        const cartItems = await cartStorage.getItems()
        const cartTotal = await cartStorage.getTotal()
        const count = await cartStorage.getItemCount()

        setItems(cartItems)
        setTotal(cartTotal)
        setItemCount(count)
      }
    }

    window?.addEventListener('storage', handleStorageChange)
    
    return () => {
      mounted = false
      window?.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const addItem = async (item: CartItem) => {
    await cartStorage.addItem(item)
    const [newItems, newTotal, newCount] = await Promise.all([
      cartStorage.getItems(),
      cartStorage.getTotal(),
      cartStorage.getItemCount()
    ])
    setItems(newItems)
    setTotal(newTotal)
    setItemCount(newCount)
  }

  const updateItemQuantity = async (itemId: number, quantity: number) => {
    await cartStorage.updateItemQuantity(itemId, quantity)
    const [newItems, newTotal, newCount] = await Promise.all([
      cartStorage.getItems(),
      cartStorage.getTotal(),
      cartStorage.getItemCount()
    ])
    setItems(newItems)
    setTotal(newTotal)
    setItemCount(newCount)
  }

  const removeItem = async (itemId: number) => {
    await cartStorage.removeItem(itemId)
    const [newItems, newTotal, newCount] = await Promise.all([
      cartStorage.getItems(),
      cartStorage.getTotal(),
      cartStorage.getItemCount()
    ])
    setItems(newItems)
    setTotal(newTotal)
    setItemCount(newCount)
  }

  const clearCart = async () => {
    await cartStorage.clearCart()
    setItems([])
    setTotal(0)
    setItemCount(0)
  }

  return {
    items,
    total,
    itemCount,
    isLoading,
    addItem,
    updateItemQuantity,
    removeItem,
    clearCart
  }
}
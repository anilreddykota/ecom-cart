'use client'

interface SkeletonProps {
  className?: string
}

export function ProductCardSkeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`rounded-lg bg-white shadow-sm overflow-hidden ${className}`}>
      {/* Image skeleton */}
      <div className="aspect-square w-full bg-gray-200 animate-pulse" />
      
      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Title skeleton */}
        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
        
        {/* Price skeleton */}
        <div className="h-6 bg-gray-200 rounded animate-pulse w-1/4" />
        
        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded animate-pulse" />
          <div className="h-3 bg-gray-200 rounded animate-pulse w-5/6" />
        </div>
      </div>
    </div>
  )
}

export function CartItemSkeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`flex items-center gap-4 py-3 ${className}`}>
      {/* Thumbnail skeleton */}
      <div className="h-16 w-16 bg-gray-200 rounded animate-pulse" />
      
      {/* Content skeleton */}
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4" />
      </div>
      
      {/* Quantity skeleton */}
      <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
    </div>
  )
}

export function ButtonLoader() {
  return (
    <div className="flex items-center justify-center">
      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
    </div>
  )
}
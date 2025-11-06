import { CartItemSkeleton } from '@/components/Skeletons'

export default function Loading() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <CartItemSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
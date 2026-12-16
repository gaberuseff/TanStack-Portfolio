import { Skeleton } from '@heroui/react'

interface WorkCardSkeletonProps {
  reversed?: boolean
}

function WorkCardSkeleton({ reversed = false }: WorkCardSkeletonProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
      <Skeleton
        className={[
          'aspect-[4/3] w-full rounded-xl lg:col-span-7',
          reversed ? 'lg:order-1' : 'lg:order-2',
        ].join(' ')}
      />

      <div
        className={[
          'flex flex-col justify-between gap-6 lg:col-span-5',
          reversed ? 'lg:order-2' : 'lg:order-1',
        ].join(' ')}
      >
        <div className="space-y-4">
          <Skeleton className="h-3.5 w-16 rounded" />
          <Skeleton className="h-8 w-4/5 rounded-md" />
          <Skeleton className="h-4 w-full rounded" />
        </div>
        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>
    </div>
  )
}

export default WorkCardSkeleton

import { Separator, Skeleton } from '@heroui/react'

function WorkDetailSkeleton() {
  return (
    <div aria-busy="true" className="space-y-10 md:space-y-12">
      {/* Header skeleton */}
      <div className="max-w-3xl space-y-5">
        <Skeleton className="h-10 w-3/4 rounded-md sm:h-12" />
        <div className="space-y-2.5">
          <Skeleton className="h-5 w-full rounded" />
          <Skeleton className="h-5 w-5/6 rounded" />
        </div>
        <div className="flex gap-3 pt-1">
          <Skeleton className="h-10 w-32 rounded-lg" />
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      </div>

      {/* Tech stack skeleton */}
      <Separator />
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-20 rounded" />
        <div className="flex flex-wrap gap-1.5">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
      </div>

      {/* Image skeleton */}
      <Skeleton className="mx-auto aspect-[4/3] w-full max-w-4xl rounded-xl" />

      {/* Features skeleton */}
      <Separator />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-3 lg:col-span-4">
          <Skeleton className="h-4 w-24 rounded" />
          <Skeleton className="h-8 w-48 rounded-md" />
        </div>
        <div className="space-y-6 lg:col-span-8">
          {[0, 1, 2, 3].map((item) => (
            <Skeleton key={item} className="h-6 w-full rounded" />
          ))}
        </div>
      </div>
    </div>
  )
}

export default WorkDetailSkeleton

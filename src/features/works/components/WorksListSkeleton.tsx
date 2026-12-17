import WorkCardSkeleton from './WorkCardSkeleton'

interface WorksListSkeletonProps {
  count?: number
}

function WorksListSkeleton({ count = 3 }: WorksListSkeletonProps) {
  return (
    <div
      aria-busy="true"
      className="divide-y divide-separator border-y border-separator"
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="py-8 md:py-12">
          <WorkCardSkeleton reversed={index % 2 === 1} />
        </div>
      ))}
    </div>
  )
}

export default WorksListSkeleton

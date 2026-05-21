import React from 'react'

export const Skeleton = ({ className }) => {
  return (
    <div className={`animate-pulse bg-gray-200 dark:bg-gray-300 rounded ${className}`}></div>
  )
}

export const TourCardSkeleton = () => {
  return (
    <div className="bg-white rounded-radius overflow-hidden shadow-card p-0 flex flex-col h-[340px]">
      <Skeleton className="h-[160px] w-full rounded-t-radius" />
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <Skeleton className="h-5 w-3/4 mb-3" />
          <Skeleton className="h-4 w-1/2 mb-3" />
        </div>
        <div className="flex justify-between items-center mt-2">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-6 w-1/4" />
        </div>
      </div>
    </div>
  )
}

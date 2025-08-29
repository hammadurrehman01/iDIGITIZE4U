export default function DetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="h-6 bg-gray-200 rounded w-32 animate-pulse"></div>
          <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Form Fields */}
        <div className="space-y-6">
          {/* Design Name */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* No. of Colors */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* Fabric Material */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* Return Hours */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* Width */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* Height */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* File Formats */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
            <div className="h-10 bg-gray-100 rounded-md animate-pulse"></div>
          </div>

          {/* Instructions */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
            <div className="h-32 bg-gray-100 rounded-md animate-pulse"></div>
          </div>
        </div>

        {/* Right Column - Attachments */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="h-5 bg-gray-200 rounded w-28 animate-pulse"></div>
            <div className="h-4 w-4 bg-gray-200 rounded-full animate-pulse"></div>
          </div>

          {/* Attachments Grid */}
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="aspect-square bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded w-full animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

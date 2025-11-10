// MenuCardShimmer.jsx
export function Simmereffect({ count = 3 }) {
  return (
    <div className="space-y-6">
      {[...Array(count)].map((_, index) => (
        <div
          key={index}
          className="flex justify-between items-start bg-gray-100 rounded-xl p-4 shadow-md animate-pulse"
        >
          {/* Left content */}
          <div className="flex-1 space-y-3 pr-4">
            {/* Title */}
            <div className="h-6 bg-gray-300 rounded w-3/4"></div>
            {/* Price */}
            <div className="h-5 bg-gray-300 rounded w-1/4"></div>
            {/* Rating */}
            <div className="h-4 bg-gray-300 rounded w-1/5"></div>
            {/* Description */}
            <div className="h-3 bg-gray-300 rounded w-full"></div>
            <div className="h-3 bg-gray-300 rounded w-5/6"></div>
            <div className="h-3 bg-gray-300 rounded w-4/6"></div>
          </div>

          {/* Right image */}
          <div className="w-32 h-24 bg-gray-300 rounded-lg flex-shrink-0"></div>

          {/* Add button */}
          <div className="w-16 h-10 bg-gray-300 rounded ml-4"></div>
        </div>
      ))}
    </div>
  );
}

const BlogsSkeleton = () => {
  return (
    <div className="grid grid-cols-12 gap-[27px]">
      {Array(3)
        .fill(null)
        .map((_, index) => (
          <div
            key={index}
            className="col-span-4 max-md:col-span-6 max-sm:col-span-12 animate-pulse"
          >
            <div className="w-full h-[200px] bg-gray-300 rounded-lg mb-3" />
            <div className="w-3/4 h-6 bg-gray-200 rounded mb-2" />
            <div className="w-1/2 h-4 bg-gray-200 rounded" />
          </div>
        ))}
    </div>
  );
};

export default BlogsSkeleton;

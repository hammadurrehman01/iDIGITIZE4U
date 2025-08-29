const PricingsSkeleton = () => {
  return (
    <div className="grid grid-cols-12 gap-[27px]">
      {Array(3)
        .fill(null)
        .map((_, index) => (
          <div
            key={index}
            className="col-span-4 max-md:col-span-6 max-sm:col-span-12 animate-pulse"
          >
            <div
              className={`w-full ${
                index === 1 ? " h-[550px] -mt-3" : " h-[500px]"
              } bg-gray-300 rounded-lg mb-3`}
            />
          </div>
        ))}
    </div>
  );
};

export default PricingsSkeleton;

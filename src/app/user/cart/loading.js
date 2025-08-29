const CartLoadingSkeleton = ({ showActionButton = true }) => {
  return (
    <div className="lg:w-[70%] w-full p-2 bg-gray-50 min-h-screen">
      {/* Cart Items */}
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="bg-white w-full pl-[25px] pr-[21px] pt-[35px] pb-[36px] rounded-xl shadow-[0px_2px_5px_rgba(0,0,0,0.15)]"
          >
            <div className="flex gap-4 items-center justify-between">
              {/* Product Image and Details */}
              <div className="col-span-6 flex items-center gap-4">
                {/* Product Image */}
                <div className="w-20 h-20 bg-gray-200 rounded-lg animate-pulse flex-shrink-0"></div>

                {/* Product Details */}
                <div className="flex-1 space-y-2">
                  <div className="h-5 bg-gray-200 rounded w-24 animate-pulse"></div>
                  <div className="space-y-1">
                    <div className="h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
                    <div className="h-3 bg-blue-200 rounded w-48 animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Price */}
              {/* <div className="col-span-3 text-center">
                <div className="h-5 bg-gray-200 rounded w-12 mx-auto animate-pulse"></div>
              </div> */}

              {/* Action Buttons */}
              {showActionButton && (
                <div className="col-span-3 flex flex-col justify-center gap-2">
                  <div className="w-8 h-8 bg-red-200 rounded animate-pulse"></div>
                  <div className="w-8 h-8 bg-gray-200 rounded animate-pulse"></div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartLoadingSkeleton;

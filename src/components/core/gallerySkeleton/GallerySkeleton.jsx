const GallerySkeleton = () => {
  return (
    <>
      <div className="flex items-center gap-5">
        <div className="w-[320px] h-[200px] bg-gray-200 rounded-[30px]" />
        <div className="w-[320px] h-[200px] bg-gray-200 rounded-[30px]" />
        <div className="w-[320px] h-[200px] bg-gray-200 rounded-[30px]" />
      </div>{" "}
      <div className="flex items-center gap-5 mt-4">
        <div className="w-[320px] h-[200px] bg-gray-200 rounded-[30px]" />
        <div className="w-[320px] h-[200px] bg-gray-200 rounded-[30px]" />
        <div className="w-[320px] h-[200px] bg-gray-200 rounded-[30px]" />
      </div>
    </>
  );
};

export default GallerySkeleton;

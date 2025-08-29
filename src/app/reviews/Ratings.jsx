import { Star } from "lucide-react";
import React from "react";

const Ratings = ({ data }) => {

  const starStats = Array.from({ length: 5 }, (_, i) => {
    const star = 5 - i;
    const found = data.filters.find((f) => f.id === star);
    return {
      stars: star,
      count: found ? found.total : 0,
    };
  });

  const maxCount = Math.max(...starStats.map((r) => r.count)) || 1;

  return (
    <section className="max-w-[948px] mx-auto flex items-center justify-center flex-col lg:flex-row gap-[93px]">
      <div className="flex justify-center flex-col">
        <div className="flex items-end">
          <p className="text-[150px] font-bold">{data?.average}</p>
          <span className="text-[#D9D9D9] text-[100px]">/5</span>
        </div>
        <div className="flex items-center gap-[7px]"> 
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-[35px] h-[35px] text-yellow-400 fill-yellow-400`}
            />
          ))}
        </div>
        <p className="text-[30px] mt-3">{data?.total} Ratings</p>
      </div>
      <div>
        {starStats.map(({ stars, count }) => (
          <div key={stars} className="flex items-center gap-4 lg:gap-6 mb-2">
            <div className="flex items-center gap-[7px]">
              {[...Array(stars)].map((_, i) => (
                <Star
                  key={i}
                  className="w-[27px] lg:w-[35px] h-[24px] lg:h-[35px] text-yellow-400 fill-yellow-400 text-[24px] mr-[8px]"
                />
              ))}
              {[...Array(5 - stars)].map((_, i) => (
                <Star
                  key={i + stars}
                  className="w-[27px] lg:w-[35px] h-[24px] lg:h-[35px] text-[#D9D9D9] text-[24px] mr-[8px]"
                />
              ))}
            </div>

            <div className="bg-[#D9D9D9] h-6 lg:h-[34px] w-[148px] lg:w-[198px] overflow-hidden flex items-center">
              <div
                className="h-full bg-yellow-400"
                style={{ width: `${(count / maxCount) * 100}%` }}
              ></div>
            </div>

            <div className="lg:text-[30px] text-[25px]">{count}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ratings;

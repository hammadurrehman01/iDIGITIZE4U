import { useState } from "react";
import { FaStar } from "react-icons/fa";

const Star = ({ selected = false, onSelect }) => (
  <div
    color={selected ? "yellow.500" : "gray.300"}
    onClick={onSelect}
    cursor="pointer"
  >
    {selected ? (
      <FaStar className="text-[#EACB61] text-[30px] cursor-pointer" />
    ) : (
      <FaStar className="text-[#D9D9D9] text-[28px] cursor-pointer" />
    )}
  </div>
);

const StarRating = ({ totalStars, rating, onRatingChange }) => {
  const [selectedStars, setSelectedStars] = useState(rating);

  const handleStarSelect = (selectedStar) => {
    setSelectedStars(selectedStar);
    onRatingChange(selectedStar);
  };

  return (
    <>
      {[...Array(totalStars)].map((_, index) => (
        <Star
          key={index}
          selected={index + 1 <= selectedStars}
          onSelect={() => handleStarSelect(index + 1)}
        />
      ))}
    </>
  );
};

export default StarRating;

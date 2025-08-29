import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CustomPagination = ({
  pagination,
  page,
  setPage,
  length,
  isLoading,
  className,
}) => {
  const [activePage, setActivePage] = useState(page);
  const totalPages = pagination?.last_page || 1; // Fallback to 1 if undefined

  const handlePageChange = (page) => {
    setActivePage(page);
    setPage(page);
  };

  const handlePrev = () => {
    if (activePage > 1) {
      handlePageChange(activePage - 1);
    }
  };

  const handleNext = () => {
    if (activePage < totalPages) {
      handlePageChange(activePage + 1);
    }
  };

  const renderPageButtons = () => {
    const maxButtons = 10; // Maximum number of page buttons to show initially
    const sideButtons = 2; // Number of buttons to show on each side of the active page
    const buttons = [];

    if (totalPages <= maxButtons) {
      // If total pages are 10 or less, show all pages
      return Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          onClick={() => handlePageChange(index + 1)}
          className={`w-10 h-10 rounded-full border ${
            activePage === index + 1
              ? "bg-primary hover:bg-[#0559a8] text-white"
              : "bg-gray-100 hover:bg-gray-300 text-gray-600"
          }`}
        >
          {index + 1}
        </button>
      ));
    }

    // If activePage is early (e.g., 1 to 5), show first 10 pages
    if (activePage <= 6) {
      for (let i = 1; i <= maxButtons; i++) {
        buttons.push(i);
      }
      if (totalPages > maxButtons) {
        buttons.push("...");
        buttons.push(totalPages);
      }
    } else if (activePage >= totalPages - 4) {
      // If activePage is near the end, show last 10 pages
      buttons.push(1);
      buttons.push("...");
      for (let i = totalPages - 9; i <= totalPages; i++) {
        buttons.push(i);
      }
    } else {
      // Show 1, 2, ..., activePage-2, activePage-1, activePage, activePage+1, activePage+2, ..., totalPages
      buttons.push(1);
      buttons.push("...");
      for (
        let i = activePage - sideButtons;
        i <= activePage + sideButtons;
        i++
      ) {
        buttons.push(i);
      }
      buttons.push("...");
      buttons.push(totalPages);
    }

    return buttons.map((item, index) =>
      item === "..." ? (
        <span
          key={`ellipsis-${index}`}
          className="w-10 h-10 flex items-center justify-center"
        >
          ...
        </span>
      ) : (
        <button
          key={item}
          onClick={() => handlePageChange(item)}
          className={`w-10 h-10 rounded-full border ${
            activePage === item
              ? "bg-primary hover:bg-[#0559a8] text-white"
              : "bg-gray-100 hover:bg-gray-300 text-gray-600"
          }`}
        >
          {item}
        </button>
      )
    );
  };

  return (
    <>
      {length !== 0 && !isLoading && (
        <div className={`${className} flex justify-center items-center gap-1 mt-8`}>
          <button
            onClick={handlePrev}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-600 text-gray-600 hover:bg-gray-200 disabled:opacity-50 mr-2"
            disabled={activePage === 1}
          >
            <ChevronLeft size={18} />
          </button>

          {renderPageButtons()}

          <button
            onClick={handleNext}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-600 text-gray-600 hover:bg-gray-200 disabled:opacity-50 ml-2"
            disabled={activePage === totalPages}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </>
  );
};

export default CustomPagination;

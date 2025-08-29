import React from "react";

const Paginations = ({ pagination, setPage, page }) => {
  // Handle pagination click
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  // Create an array of page numbers for rendering
  const pageNumbers = Array.from(
    { length: pagination.last_page },
    (_, i) => i + 1
  );

  return (
    <div>
      {/* Render pagination */}
      <div className="flex justify-center items-center mt-[30px]">
        {pageNumbers.map((pageNumber) => {
          // Display the first four pages and the last page
          if (
            pageNumber === 1 ||
            pageNumber === pagination.current_page - 1 ||
            pageNumber === pagination.current_page ||
            pageNumber === pagination.current_page + 1 ||
            pageNumber === pagination.last_page
          ) {
            return (
              <button
                className={`font-montserrat text-[1rem] w-8 h-8 font-normal px-[10px] py-[6px] mx-[5px] rounded-[5px] ${
                  pagination.current_page == pageNumber
                    ? "bg-primary text-white"
                    : "border"
                }`}
                key={pageNumber}
                onClick={() => handlePageChange(pageNumber)}
                disabled={pagination.current_page === pageNumber}
              >
                {pageNumber}
              </button>
            );
          }
          // Display ellipsis after the fourth page
          else if (pageNumber === pagination.current_page - 2) {
            return <span key="ellipsis">...</span>;
          }
          return null;
        })} 
      </div>
    </div>
  );
};

export default Paginations;

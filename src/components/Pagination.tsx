"use client";

import { useState } from "react";
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";

export default function Pagination() {
  const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const [activePage, setActivePage] = useState(0);

  const nextPage = () => {
    if (activePage === pages.length - 1) {
      return setActivePage(0);
    }
    setActivePage((prev) => prev + 1);
  };

  const previousPage = () => {
    if (activePage === 0) return setActivePage(pages.length - 1);
    setActivePage((prev) => prev - 1);
  };

  const handlePageTravel = (index: number) => setActivePage(index);
  return (
    <div className="text-text dark:text-text-dark flex justify-between py-5">
      <div
        className="flex cursor-pointer items-center gap-1"
        onClick={previousPage}
      >
        <span>
          <RiArrowLeftLine />
        </span>
        <span className="text-xs md:text-sm">Previous</span>
      </div>
      <PaginationPages
        pages={pages}
        activePage={activePage}
        handlePageTravel={handlePageTravel}
      />
      <div
        className="flex cursor-pointer items-center gap-1"
        onClick={nextPage}
      >
        <span className="text-xs md:text-sm">Next</span>
        <span>
          <RiArrowRightLine />
        </span>
      </div>
    </div>
  );
}

const PaginationPages = ({
  pages,
  activePage,
  handlePageTravel,
}: {
  pages: number[];
  activePage: number;
  handlePageTravel: (index: number) => void;
}) => {
  const viewdPages = [...pages.slice(0, 3), ...pages.slice(-3)];

  return (
    <div className="space-x-1">
      {pages.map((_, index) => {
        if (viewdPages.includes(index + 1)) {
          return (
            <span
              key={index}
              onClick={() => handlePageTravel(index)}
              className={`${activePage === index ? "dark:text-background-dark bg-purple-50 text-purple-500" : ""} hover:dark:text-background-dark inline-flex aspect-square size-6 cursor-pointer items-center justify-center rounded font-semibold hover:bg-purple-50 md:size-8`}
            >
              {index + 1}
            </span>
          );
        }
        return <span key={index}>{"."}</span>;
      })}
    </div>
  );
};

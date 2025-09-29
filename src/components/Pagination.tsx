"use client";

import { useState } from "react";
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";

type Props = {
  pages: number;
};

export default function Pagination({ pages }: Props) {
  const [activePage, setActivePage] = useState(1);

  const nextPage = () => {
    if (activePage === pages) {
      return setActivePage(1);
    }
    setActivePage((prev) => prev + 1);
  };

  const previousPage = () => {
    if (activePage === 1) return setActivePage(pages);
    setActivePage((prev) => prev - 1);
  };

  const handlePageTravel = (index: number) => setActivePage(index);
  return (
    <div className="text-text dark:text-text-dark flex justify-between py-5">
      <div
        className="flex cursor-pointer items-center gap-1"
        onClick={previousPage}
      >
        <span className="text-xl md:text-lg">
          <RiArrowLeftLine />
        </span>
        <span className="hidden text-xs md:block md:text-sm">Previous</span>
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
        <span className="hidden text-xs md:block md:text-sm">Next</span>
        <span>
          <RiArrowRightLine className="text-xl md:text-lg" />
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
  pages: number;
  activePage: number;
  handlePageTravel: (index: number) => void;
}) => {
  const viewdPages = new Set([
    1,
    2,
    pages - 1,
    pages,
    activePage - 1,
    activePage,
    activePage + 1,
  ]);

  const filteredViewdPages = Array.from(viewdPages).filter(
    (page) => page > 0 && page <= pages,
  );

  return (
    <div className="space-x-1">
      {Array.from({ length: pages }).map((_, index) => {
        if (filteredViewdPages.includes(index + 1)) {
          return (
            <span
              key={index}
              onClick={() => handlePageTravel(index + 1)}
              className={`${activePage === index + 1 ? "dark:text-background-dark bg-purple-50 text-purple-500" : ""} hover:dark:text-background-dark inline-flex aspect-square size-6 cursor-pointer items-center justify-center rounded font-semibold hover:bg-purple-50 md:size-8`}
            >
              {index + 1}
            </span>
          );
        }
        // return <span key={index}>{"."}</span>;
      })}
    </div>
  );
};

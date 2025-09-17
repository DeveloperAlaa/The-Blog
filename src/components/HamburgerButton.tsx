"use client";

import { IoMdMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";

type Props = {
  isOpend: boolean;
  handleState: () => void;
};

export default function HamburgerButton({ isOpend, handleState }: Props) {
  return (
    <button
      type="button"
      aria-label={isOpend ? "close menu" : "open menu"}
      onClick={handleState}
      className="relative z-10 cursor-pointer text-3xl md:hidden"
    >
      {isOpend ? <IoCloseSharp /> : <IoMdMenu />}
    </button>
  );
}

"use client";

import Link from "next/link";
import Switch from "./Switch";
import { useEffect, useState } from "react";
import HamburgerButton from "./HamburgerButton";

export default function Header() {
  const [isOpened, setIsOpened] = useState(false);
  const handleToggle = () => {
    setIsOpened((prev) => !prev);
  };
  useEffect(() => {
    if (isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpened]);
  return (
    <header className="dark:text-foreground-dark bg-background/50 dark:bg-background-dark/80 sticky top-0 z-20 flex items-center justify-between px-[var(--wrapper-px)] py-[var(--header-py)] backdrop-blur-lg md:px-[var(--wrapper-px-md)] md:py-[var(--header-py-md)]">
      <h1 className="text-[20px] font-semibold">THE BLOG</h1>
      <nav className="hidden">
        <ul className="text-text dark:text-text-dark flex items-center gap-5">
          <li>
            <Link href="/">Blog</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/newsletter">Newsletter</Link>
          </li>
          <li>
            <Switch />
          </li>
        </ul>
      </nav>

      {/* desktop nav */}

      <nav className="hidden md:block">
        <ul className="text-text dark:text-text-dark flex items-center gap-5">
          <li>
            <Link href="/">Blog</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/newsletter">Newsletter</Link>
          </li>
          <li>
            <Switch />
          </li>
        </ul>
      </nav>

      {/* mobile nav */}
      <nav
        className={`${isOpened ? "fixed" : "hidden"} bg-background dark:bg-background-dark text-text dark:text-text-dark absolute inset-0 flex h-screen items-center justify-center md:hidden`}
      >
        {/* <HamburgerButton isOpend={isOpened} handleState={handleToggle} />   */}
        <ul className="text-text dark:text-text-dark flex flex-col items-center gap-10">
          <li>
            <Link href="/">Blog</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/newsletter">Newsletter</Link>
          </li>
          <li>
            <Switch />
          </li>
        </ul>
      </nav>

      <HamburgerButton isOpend={isOpened} handleState={handleToggle} />
    </header>
  );
}

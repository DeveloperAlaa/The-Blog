"use client";

import Link from "next/link";
import Switch from "./Switch";
import { useEffect, useRef, useState } from "react";
import HamburgerButton from "./HamburgerButton";
import { usePathname } from "next/navigation";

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

  const pathname = usePathname();
  const navRef = useRef<HTMLUListElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const updateIndicator = () => {
      if (!navRef.current) return;

      const activeLink = navRef.current.querySelector<HTMLLIElement>(
        `a[href="${pathname}"]`,
      );
      if (activeLink) {
        const rect = activeLink.getBoundingClientRect();
        const containerRect = navRef.current.getBoundingClientRect();

        setIndicatorStyle({
          left: rect.left - containerRect.left,
          width: rect.width,
        });
      }
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);

    return () => {
      window.removeEventListener("resize", updateIndicator);
    };
  }, [pathname]);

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
        <ul
          ref={navRef}
          className="text-text dark:text-text-dark relative flex items-center gap-5"
        >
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

          <span
            className="bg-text dark:bg-text-dark absolute bottom-[-2px] h-[3px] rounded transition-all duration-500"
            style={{
              left: indicatorStyle.left,
              width: indicatorStyle.width,
            }}
          />
        </ul>
      </nav>

      {/* mobile nav */}
      <nav
        className={`${isOpened ? "fixed" : "hidden"} bg-background dark:bg-background-dark text-text dark:text-text-dark absolute inset-0 flex h-screen items-center justify-center md:hidden`}
      >
        {/* <HamburgerButton isOpend={isOpened} handleState={handleToggle} />   */}
        <ul className="text-text dark:text-text-dark flex flex-col items-center gap-10">
          <li onClick={() => setIsOpened(false)}>
            <Link href="/">Blog</Link>
          </li>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li onClick={() => setIsOpened(false)}>
            <Link href="/about">About</Link>
          </li>
          <li onClick={() => setIsOpened(false)}>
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

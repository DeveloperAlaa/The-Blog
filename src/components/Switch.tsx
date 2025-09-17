"use client";
import { useTheme } from "../hooks/useTheme";

import { FiSun, FiMoon } from "react-icons/fi";

export default function Switch() {
  const { theme, toggleTheme, isHydrated } = useTheme();
  const isDark = theme === "dark";

  if (!isHydrated) return null;
  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex h-8 w-18 cursor-pointer items-center justify-center rounded-full bg-gray-300 transition-colors duration-300 focus:outline-none dark:bg-gray-700"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span
        className={`absolute top-1 left-1 h-6 w-6 transform rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${
          isDark ? "translate-x-10" : ""
        }`}
      ></span>

      {/* Icons */}
      <div className="relative z-10 flex w-full items-center justify-between px-2">
        <FiSun className="h-4 w-4 text-yellow-500" />
        <FiMoon className="h-4 w-4 text-slate-500" />
      </div>
    </button>
  );
}

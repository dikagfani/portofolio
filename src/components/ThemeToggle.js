"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const {resolvedTheme, setTheme} = useTheme();

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button type="button" onClick={toggleTheme} aria-label="Ganti tema" className="fixed top-4 right-4 cursor-pointer rounded-full border-2 border-foreground p-3">
      <Moon className="size-5 dark:hidden" />
      <Sun className="hidden size-5 dark:block"/>
    </button>
  )
}
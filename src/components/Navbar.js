"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { content } from "@/data/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = content.nav.map((item) => (
      <li key={item.href}>
        <a
          href={item.href}
          onClick={() => setIsOpen(false)}
          // className="hover:underline"
        >
          {item.label}
        </a>
      </li>
    ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#home" className="text-lg font-bold">
          {content.brand}
        </a>
        <div className="flex items-center gap-4">
          <ul className="hidden gap-6 text-sm font-bold md:flex">{links}</ul>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            className="cursor-pointer md:hidden"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <ul className="flex flex-col gap-4 px-4 pb-4 font-bold md:hidden">
          {links}
        </ul>
      )}
    </header>
  );
}

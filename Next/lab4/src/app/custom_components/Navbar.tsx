"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
  { href: "/rendering", label: "Rendering" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkList = links.map((l) => (
    <Link
      key={l.href}
      href={l.href}
      onClick={() => setOpen(false)}
      className={`px-3 py-2 rounded hover:bg-brand-dark ${pathname === l.href ? "bg-brand-dark font-bold" : ""}`}
    >
      {l.label}
    </Link>
  ));

  return (
    <nav className="bg-brand text-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="font-bold text-lg">Product Dashboard</span>

        <div className="hidden md:flex items-center gap-2">
          {linkList}
          <ThemeToggle />
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Button variant="secondary" onClick={() => setOpen(!open)}>Menu</Button>
        </div>
      </div>

      {open && <div className="md:hidden flex flex-col px-4 pb-3">{linkList}</div>}
    </nav>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav style={{ display: "flex", gap: 16, padding: 16, borderBottom: "1px solid var(--border)" }}>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          style={{ color: pathname === l.href ? "var(--primary)" : "black", fontWeight: pathname === l.href ? "bold" : "normal" }}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
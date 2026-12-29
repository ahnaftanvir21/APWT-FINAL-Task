"use client";
import Button from "./Button";

export default function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.theme = isDark ? "dark" : "light";
  }

  return <Button variant="secondary" onClick={toggle}>Theme</Button>;
}

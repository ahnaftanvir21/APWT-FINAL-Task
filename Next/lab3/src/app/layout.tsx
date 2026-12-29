import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Dashboard",
  description: "Product inventory app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (localStorage.theme === "dark") document.documentElement.classList.add("dark");`,
          }}
        />
      </head>
      <body className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
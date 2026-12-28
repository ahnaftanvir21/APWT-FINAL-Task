import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./custom_components/Navbar";

export const metadata: Metadata = {
  title: "Product Dashboard",
  description: "Product inventory app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ padding: 16 }}>{children}</main>
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "Crate",
  description: "Collect anything. Find everything."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="pb-16">{children}</main>
      </body>
    </html>
  );
}

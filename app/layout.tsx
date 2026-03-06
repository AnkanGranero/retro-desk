// app/layout.tsx  (Next.js 13+ App Router)

import type { Metadata } from "next";
import "./globals.css"; // ← import CSS vars + font here

export const metadata: Metadata = {
  title: "RetroDesk 1.0",
  description: "A retro desktop built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, overflow: "hidden" }}>
        {children}
      </body>
    </html>
  );
}

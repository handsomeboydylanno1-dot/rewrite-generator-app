import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Rewrite Generator",
  description: "A rewrite generator tool built with Next.js, Tailwind CSS, and iron-session."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Founder Intelligence | SpaceX",
  description: "SpaceX Founder Intelligence Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

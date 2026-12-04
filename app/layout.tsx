
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Founder Intelligence | SpaceX",
  description:
    "An interactive business intelligence dashboard exploring SpaceX, its founder, financial performance, competitors and business risks.",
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

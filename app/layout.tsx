import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Founder Intelligence | SpaceX",
  description: "Founder, financial performance, competitive position and risk intelligence dashboard.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

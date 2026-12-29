import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FAISAL ESTATES | Beyond Properties. Extraordinary Living.",
  description: "Discover exceptional homes, remarkable destinations and considered property opportunities with FAISAL ESTATES.",
  metadataBase: new URL("https://faisal-estates.vercel.app"),
  openGraph: { title: "FAISAL ESTATES", description: "Beyond Properties. Extraordinary Living.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
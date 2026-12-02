import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "KASUWA — Your Market. Your People.", description: "Discover products from independent Nigerian sellers and support local businesses.", applicationName: "KASUWA" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

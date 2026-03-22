import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AI Charity/Donation Impact Calculator", description: "AI-powered AI Charity/Donation Impact Calculator" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

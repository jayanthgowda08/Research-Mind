import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResearchMind — Scientific Knowledge Discovery Platform",
  description: "ResearchMind transforms research papers into connected knowledge using AI, semantic search, knowledge graphs, and intelligent reasoning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="min-h-full flex flex-col bg-background text-[#F8FAFC]">
        {children}
      </body>
    </html>
  );
}

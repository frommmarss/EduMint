import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EduMint | Proof of Knowledge",
  description: "A Next.js + Tailwind dApp where users complete a 10-question English grammar quiz to mint an on-chain achievement certificate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-950 text-slate-50`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Using Outfit as modern font
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

import { Providers } from "@/components/Providers";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HSM - Developer Community",
  description: "Create. Connect. Innovate. The ultimate platform for developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.className} bg-background text-foreground min-h-screen flex flex-col`}>
        <Providers>
          <div className="bg-grid-pattern fixed inset-0 -z-10 opacity-30" />
          <div className="fixed inset-0 bg-background/50 -z-10" />
          <Navbar />
          <main className="flex-grow pt-16 relative">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

import { Inter } from "next/font/google";

import Header from "../components/Header";
import Footer from "../components/Footer";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-background dark:bg-background-dark font-inter">
        <div className="grid min-h-dvh grid-rows-[auto_1fr_auto]">
          <Header />
          <main className="relative px-5 md:px-25">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

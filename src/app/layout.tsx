import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/contexts/UserContext";
import { DataProvider } from "@/contexts/DataContext";
import { AffiliateProvider } from "@/contexts/AffiliateContext";
import SeedDataProvider from "@/components/SeedDataProvider";
import { ToastProvider } from "@/contexts/ToastContext";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "AffiliateHub Pro",
  description: "Connect with top brands, publish engaging content, and sell products online. AffiliateHub Pro empowers affiliates, content creators, and e-commerce stores to thrive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body
        className={`${workSans.variable} bg-background-light font-display`}
      >
        <UserProvider>
          <DataProvider>
            <AffiliateProvider>
              <ToastProvider>
                <SeedDataProvider />
                <div className="flex flex-col min-h-screen">
                  {children}
                </div>
              </ToastProvider>
            </AffiliateProvider>
          </DataProvider>
        </UserProvider>
      </body>
    </html>
  );
}
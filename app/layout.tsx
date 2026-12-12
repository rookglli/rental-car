import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Inter } from "next/font/google";
import Header from "@/components/Header/Header";
import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";
import ToastNotifications from "@/components/ToastNotifications/ToastNotifications";
import styles from "./layout.module.css";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RentalCar",
    template: "%s | RentalCar",
  },
  description:
    "Find your perfect rental car. Reliable and budget-friendly rentals for any journey.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${inter.variable} ${styles.body}`}>
        <TanStackProvider>
          <Header />

          <main className={styles.main}>{children}</main>

          <ToastNotifications />
        </TanStackProvider>
      </body>
    </html>
  );
}

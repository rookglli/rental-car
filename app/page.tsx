import type { Metadata } from "next";
import Hero from "@/components/Hero/Hero";

export const metadata: Metadata = {
  title: "Car Rental Service",

  description:
    "Find your perfect rental car with RentalCar. Explore reliable and budget-friendly vehicles for your next journey.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "RentalCar",
    title: "RentalCar — Find your perfect rental car",
    description: "Reliable and budget-friendly rentals for any journey.",
    url: "/",
    images: [
      {
        url: "/images/rental-car-hero.jpg",
        alt: "RentalCar — Car rental service",
      },
    ],
  },
};

export default function HomePage() {
  return <Hero />;
}

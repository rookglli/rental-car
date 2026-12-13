import type { Metadata } from "next";
import Container from "@/components/Container/Container";
import CatalogClient from "@/components/CatalogClient/CatalogClient";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Car Catalog",

  description:
    "Browse available rental cars. Filter vehicles by brand, rental price and mileage to find your perfect car.",

  alternates: {
    canonical: "/catalog",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "RentalCar",
    title: "Car Catalog | RentalCar",
    description: "Explore our car catalog and find a rental vehicle that suits your needs.",
    url: "/catalog",
    images: [
      {
        url: "/images/rental-car-hero.jpg",
        alt: "RentalCar car catalog",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Car Catalog | RentalCar",
    description: "Browse and filter available rental cars.",
    images: ["/images/rental-car-hero.jpg"],
  },
};

export default function CatalogPage() {
  return (
    <div className={styles.page}>
      <Container>
        <h1 className={styles.title}>Car Catalog</h1>
        <CatalogClient />
      </Container>
    </div>
  );
}

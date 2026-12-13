import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/Container/Container";
import CarDetailsClient from "@/components/CarDetailsClient/CarDetailsClient";
import Loader from "@/components/Loader/Loader";
import { fetchCarById } from "@/lib/api/cars";
import styles from "./page.module.css";

interface CarDetailsPageProps {
  params: Promise<{
    carId: string;
  }>;
}

export async function generateMetadata({ params }: CarDetailsPageProps): Promise<Metadata> {
  const { carId } = await params;

  const pageUrl = `/catalog/${encodeURIComponent(carId)}`;

  try {
    const car = await fetchCarById(carId);

    const title = `${car.brand} ${car.model}, ${car.year}`;

    const description =
      car.description ||
      `Rent the ${title}. Explore specifications, rental conditions and booking information.`;

    return {
      title,

      description,

      alternates: {
        canonical: pageUrl,
      },

      openGraph: {
        type: "website",
        locale: "en_US",
        siteName: "RentalCar",
        title: `${title} | RentalCar`,
        description,
        url: pageUrl,
        images: [
          {
            url: car.img,
            alt: title,
          },
        ],
      },

      twitter: {
        card: "summary_large_image",
        title: `${title} | RentalCar`,
        description,
        images: [car.img],
      },
    };
  } catch {
    return {
      title: "Car Details",

      description: "Explore car specifications, rental conditions and booking information.",

      alternates: {
        canonical: pageUrl,
      },

      openGraph: {
        type: "website",
        locale: "en_US",
        siteName: "RentalCar",
        title: "Car Details | RentalCar",
        description: "Explore car specifications and rental information.",
        url: pageUrl,
        images: ["/images/rental-car-hero.jpg"],
      },

      twitter: {
        card: "summary_large_image",
        title: "Car Details | RentalCar",
        description: "Explore car specifications and rental information.",
        images: ["/images/rental-car-hero.jpg"],
      },
    };
  }
}

async function CarDetailsContent({ params }: CarDetailsPageProps) {
  const { carId } = await params;

  return <CarDetailsClient carId={carId} />;
}

export default function CarDetailsPage({ params }: CarDetailsPageProps) {
  return (
    <div className={styles.page}>
      <Container>
        <Suspense
          fallback={
            <Loader
              title="Loading car details..."
              description="Please wait while we prepare your car details."
            />
          }
        >
          <CarDetailsContent params={params} />
        </Suspense>
      </Container>
    </div>
  );
}

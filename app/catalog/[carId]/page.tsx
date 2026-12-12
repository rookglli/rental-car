import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/Container/Container";
import CarDetailsClient from "@/components/CarDetailsClient/CarDetailsClient";
import Loader from "@/components/Loader/Loader";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Car Details",
  description:
    "Explore car specifications, rental conditions and booking information.",
};

interface CarDetailsPageProps {
  params: Promise<{
    carId: string;
  }>;
}

async function CarDetailsContent({
  params,
}: CarDetailsPageProps) {
  const { carId } = await params;

  return <CarDetailsClient carId={carId} />;
}

export default function CarDetailsPage({
  params,
}: CarDetailsPageProps) {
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
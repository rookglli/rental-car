import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/types/car";
import styles from "./CarCard.module.css";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const { id, brand, model, year, type, img, rentalPrice, rentalCompany, location, mileage } = car;

  const formattedMileage = new Intl.NumberFormat("en-US").format(mileage).replace(/,/g, " ");

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={img}
          alt={`${brand} ${model}, ${year}`}
          fill
          sizes="244px"
          className={styles.image}
        />
      </div>

      <div className={styles.heading}>
        <h2 className={styles.title} title={`${brand} ${model}, ${year}`}>
          {brand} <span className={styles.model}>{model}</span>, {year}
        </h2>

        <span className={styles.price}>${rentalPrice}</span>
      </div>

      <div className={styles.info}>
        <div className={styles.infoRow}>
          <span>{location.city}</span>
          <span>{location.country}</span>
          <span className={styles.company} title={rentalCompany}>
            {rentalCompany}
          </span>
        </div>

        <div className={styles.infoRow}>
          <span className={styles.carType}>{type.toLowerCase()}</span>
          <span>{formattedMileage} km</span>
        </div>
      </div>

      <Link
        href={`/catalog/${id}`}
        target="_blank"
        rel="noopener noreferrer"
        prefetch={false}
        className={styles.button}
        aria-label={`Read more about ${brand} ${model} (opens in a new tab)`}
      >
        Read more
      </Link>
    </article>
  );
}

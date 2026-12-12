import Image from "next/image";
import {
  LuCalendarDays,
  LuCarFront,
  LuCircleCheck,
  LuFuel,
  LuMapPin,
  LuRoute,
  LuSettings,
} from "react-icons/lu";
import BookingForm from "@/components/BookingForm/BookingForm";
import type { Car } from "@/types/car";
import { getCarArticle } from "@/utils/getCarArticle";
import styles from "./CarDetails.module.css";

interface CarDetailsProps {
  car: Car;
}

export default function CarDetails({ car }: CarDetailsProps) {
  const article = getCarArticle(car.img);

  const specifications = [
    {
      label: "Year",
      value: car.year,
      Icon: LuCalendarDays,
    },
    {
      label: "Type",
      value: car.type,
      Icon: LuCarFront,
    },
    {
      label: "Fuel Consumption",
      value: car.fuelConsumption,
      Icon: LuFuel,
    },
    {
      label: "Engine",
      value: car.engine,
      Icon: LuSettings,
    },
    {
      label: "Mileage",
      value: `${car.mileage} km`,
      Icon: LuRoute,
    },
  ];

  return (
    <article className={styles.details}>
      <div className={styles.leftColumn}>
        <div className={styles.imageWrapper}>
          <Image
            src={car.img}
            alt={`${car.brand} ${car.model}, ${car.year}`}
            fill
            sizes="(max-width: 900px) 100vw, 640px"
            loading="eager"
            className={styles.image}
          />
        </div>

        <BookingForm key={car.id} carId={car.id} />
      </div>

      <div className={styles.information}>
        <div className={styles.introduction}>
          <div className={styles.heading}>
            <h1 className={styles.title}>
              {car.brand} {car.model}, {car.year}
            </h1>

            {article && <span className={styles.article}>Article: {article}</span>}
          </div>

          <p className={styles.location}>
            <LuMapPin aria-hidden="true" />
            <span>
              {car.location.city}, {car.location.country}
            </span>
          </p>

          <p className={styles.price}>${car.rentalPrice}</p>

          <p className={styles.description}>{car.description}</p>
        </div>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Rental Conditions:</h2>

            <ul className={styles.list}>
              {car.rentalConditions.map((condition, index) => (
                <li key={`${condition}-${index}`} className={styles.listItem}>
                  <LuCircleCheck aria-hidden="true" />
                  <span>{condition}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Car Specifications:</h2>

            <ul className={styles.list}>
              {specifications.map(({ label, value, Icon }) => (
                <li key={label} className={styles.listItem}>
                  <Icon aria-hidden="true" />

                  <span>
                    {label}: {value}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Features</h2>

            <ul className={styles.list}>
              {car.features.map((feature, index) => (
                <li key={`${feature}-${index}`} className={styles.listItem}>
                  <LuCircleCheck aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}

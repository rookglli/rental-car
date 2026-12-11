import CarCard from "@/components/CarCard/CarCard";
import type { Car } from "@/types/car";
import styles from "./CarList.module.css";

interface CarListProps {
  cars: Car[];
}

export default function CarList({ cars }: CarListProps) {
  return (
    <ul className={styles.list} aria-label="Available rental cars">
      {cars.map((car) => (
        <li key={car.id} className={styles.item}>
          <CarCard car={car} />
        </li>
      ))}
    </ul>
  );
}

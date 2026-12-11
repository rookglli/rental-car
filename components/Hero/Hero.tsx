import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container/Container";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Image
        src="/images/rental-car-hero.jpg"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className={styles.background}
      />

      <Container className={styles.content}>
        <h1 id="hero-title" className={styles.title}>
          Find your perfect rental car
        </h1>

        <p className={styles.description}>Reliable and budget-friendly rentals for any journey</p>

        <Link href="/catalog" className={styles.button}>
          View Catalog
        </Link>
      </Container>
    </section>
  );
}

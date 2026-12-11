import type { Metadata } from "next";
import Container from "@/components/Container/Container";
import CatalogClient from "@/components/CatalogClient/CatalogClient";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Explore our selection of rental cars and find your perfect vehicle.",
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

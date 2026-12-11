import type { Metadata } from "next";
import Container from "@/components/Container/Container";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Explore our selection of rental cars and find your perfect vehicle.",
};

export default function CatalogPage() {
  return (
    <Container>
      <h1>Car Catalog</h1>
    </Container>
  );
}

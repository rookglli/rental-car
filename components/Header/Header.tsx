"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/Container/Container";
import styles from "./Header.module.css";

const navigationLinks = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/catalog",
    label: "Catalog",
  },
];

interface NavigationLinksProps {
  pathname?: string | null;
}

function NavigationLinks({ pathname }: NavigationLinksProps) {
  return (
    <ul className={styles.navList}>
      {navigationLinks.map(({ href, label }) => {
        const isActive = pathname === href;

        return (
          <li key={href}>
            <Link
              href={href}
              className={`${styles.navLink}${isActive ? ` ${styles.active}` : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveNavigation() {
  const pathname = usePathname();

  return <NavigationLinks pathname={pathname} />;
}

export default function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image src="/images/rental-car-logo.svg" alt="RentalCar" width={102} height={16} />
        </Link>

        <nav aria-label="Main navigation">
          <Suspense fallback={<NavigationLinks />}>
            <ActiveNavigation />
          </Suspense>
        </nav>
      </Container>
    </header>
  );
}

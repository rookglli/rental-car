<div align="center">

# RentalCar

### Car Rental Web Application

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-00AAD4?style=for-the-badge&logo=cssmodules&logoColor=white)

A car rental application with server-side filtering, pagination,
dynamic vehicle pages and an integrated booking system.

[![Live Demo](https://img.shields.io/badge/Live_Demo-00AAD4?style=for-the-badge&logo=vercel&logoColor=white)](https://rental-car-five-inky.vercel.app/)

[Explore the Features](#features) ·
[Getting Started](#getting-started) ·
[API Integration](#api-integration)

</div>

---

## Overview

RentalCar is a car rental web application developed as an individual
technical assessment project for GoIT.

The application allows users to browse available vehicles, filter cars
by different criteria, explore detailed vehicle information and submit
rental requests through an integrated booking form.

The project focuses on reusable component architecture, type safety,
efficient server-state management, API integration and implementation
of the provided Figma design.

## Screenshots

### Home Page

![RentalCar Home Page](docs/screenshots/home.png)

### Car Catalog

![RentalCar Car Catalog](docs/screenshots/catalog.png)

### Car Details and Booking Form

![RentalCar Car Details](docs/screenshots/car-details.png)

## Features

### Home Page

- Landing page based on the provided Figma design.
- Navigation between application pages.
- Optimized images and custom typography.
- Quick access to the car catalog.

### Car Catalog

- Vehicle data fetched from an external REST API.
- Server-side filtering by car brand.
- Filtering by maximum rental price.
- Filtering by minimum and maximum mileage.
- Combined filtering criteria.
- Filter reset functionality.
- Load More pagination using TanStack Query.
- Loading, empty and error states.
- Reusable car card components.

### Car Details

- Dynamic routing based on the vehicle ID.
- Vehicle details opened in a new browser tab.
- Optimized vehicle images.
- Rental prices and location information.
- Vehicle specifications and rental conditions.
- Additional vehicle features.
- Handling of unavailable vehicles and API errors.

### Booking System

- Booking form powered by React Hook Form.
- Schema-based validation using Zod.
- Name, email and comment validation.
- Accessible field-level error messages.
- Booking requests submitted through the REST API.
- Mutation management using TanStack Query.
- Client-side protection against duplicate submissions.
- Success and error toast notifications.
- Automatic form reset after successful submission.
- Preservation of form values when a request fails.

### SEO and Performance

- Static and dynamic page metadata.
- Open Graph and Twitter Card integration.
- Canonical URLs.
- Custom SVG favicon.
- Server-side vehicle data prefetching.
- TanStack Query cache hydration.
- Request-scoped memoization using React cache.
- Image optimization using Next.js Image.
- Font optimization using Next.js Font.

## Tech Stack

| Technology          | Purpose                                                     |
| ------------------- | ----------------------------------------------------------- |
| Next.js             | Application framework, App Router, server rendering and SEO |
| React               | Component-based user interface                              |
| TypeScript          | Static typing and type safety                               |
| TanStack Query      | Server-state management, caching, pagination and mutations  |
| Axios               | REST API communication                                      |
| React Hook Form     | Form state management                                       |
| Zod                 | Schema-based data validation                                |
| Hook Form Resolvers | Integration between React Hook Form and Zod                 |
| React Select        | Custom select components                                    |
| React Hot Toast     | User notifications                                          |
| React Icons         | Interface icons                                             |
| CSS Modules         | Component-scoped styling                                    |
| ESLint              | Static code analysis                                        |
| Prettier            | Consistent code formatting                                  |
| Git and GitHub      | Version control and pull request workflow                   |

## Application Routes

| Route              | Description                              |
| ------------------ | ---------------------------------------- |
| `/`                | Home page                                |
| `/catalog`         | Car catalog with filters and pagination  |
| `/catalog/[carId]` | Dynamic vehicle details and booking form |

## Architecture

The project separates presentation components, business logic,
API communication, validation schemas and TypeScript models.

### Server-State Management

TanStack Query is used to manage asynchronous server data:

- `useQuery` for vehicle details and filter options.
- `useInfiniteQuery` for catalog pagination.
- `useMutation` for booking requests.
- Query keys based on vehicle IDs and applied filters.
- Cache management and request cancellation.
- Loading and error state management.

### Server-Side Data Prefetching

The vehicle details page uses server-side prefetching and cache
hydration to reduce unnecessary client-side data requests.

```text
Next.js Server Component
          |
       React cache
          |
        REST API
          |
    +-----+---------+
    |               |
Metadata       Prefetch Query
                    |
                dehydrate
                    |
             HydrationBoundary
                    |
              Client Component
```

The metadata generator and server-side prefetching share a memoized
vehicle data function within the server rendering request.

### Booking Workflow

```text
Booking Form
     |
React Hook Form
     |
Zod Validation
     |
TanStack Query Mutation
     |
Axios POST Request
     |
REST API
     |
Success or Error Notification
```

## Project Structure

```text
rental-car/
├── app/
│   ├── catalog/
│   │   └── [carId]/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── docs/
│   └── screenshots/
├── hooks/
├── lib/
│   └── api/
├── public/
│   └── images/
├── schemas/
├── types/
├── utils/
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

| Directory     | Responsibility                           |
| ------------- | ---------------------------------------- |
| `app/`        | Application routes, layouts and metadata |
| `components/` | Reusable interface components            |
| `hooks/`      | Custom hooks and server-state management |
| `lib/api/`    | Axios configuration and API functions    |
| `schemas/`    | Zod validation schemas                   |
| `types/`      | TypeScript interfaces and data models    |
| `utils/`      | Reusable utility functions               |
| `public/`     | Static application assets                |
| `docs/`       | Project documentation and screenshots    |

## API Integration

RentalCar communicates with the external GoIT Car Rental REST API.

**Base URL:**

```text
https://car-rental-api.goit.study
```

### Endpoints

| Method | Endpoint                         | Description                                     |
| ------ | -------------------------------- | ----------------------------------------------- |
| GET    | `/cars`                          | Retrieve vehicles with filtering and pagination |
| GET    | `/cars/filters`                  | Retrieve available filter options               |
| GET    | `/cars/{id}`                     | Retrieve vehicle details                        |
| POST   | `/cars/{carId}/booking-requests` | Submit a booking request                        |

### Catalog Query Parameters

| Parameter    | Type   | Description                 |
| ------------ | ------ | --------------------------- |
| `brand`      | string | Vehicle brand               |
| `price`      | number | Maximum rental price        |
| `minMileage` | number | Minimum mileage             |
| `maxMileage` | number | Maximum mileage             |
| `page`       | number | Current page                |
| `perPage`    | number | Number of vehicles per page |

Example:

```text
/cars?brand=Buick&price=40&page=1&perPage=12
```

### Booking Request Example

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "comment": "I would like to rent this car."
}
```

API documentation:
[GoIT Car Rental API](https://car-rental-api.goit.study)

## Getting Started

### Prerequisites

- Node.js 24 LTS recommended.
- npm.
- Git.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/rookglli/rental-car.git
```

2. Navigate to the project directory:

```bash
cd rental-car
```

3. Install dependencies:

```bash
npm ci
```

4. Create a local environment file:

```bash
cp .env.example .env.local
```

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
in your browser.

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=https://car-rental-api.goit.study
```

| Variable              | Description                             |
| --------------------- | --------------------------------------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the external car rental API |
| `SITE_URL`            | Optional canonical application URL      |

The application can also use Vercel's production URL for metadata
generation.

Local environment files are excluded from version control.
The `.env.example` file provides the public API configuration.

## Available Scripts

| Command                  | Description                  |
| ------------------------ | ---------------------------- |
| `npm run dev`            | Start the development server |
| `npm run build`          | Create a production build    |
| `npm run start`          | Start the production server  |
| `npm run lint`           | Run ESLint                   |
| `npx tsc --noEmit`       | Check TypeScript types       |
| `npx prettier --check .` | Check code formatting        |

## Code Quality

The project follows the following development practices:

- Type-safe API communication.
- Separation of concerns.
- Reusable React components and custom hooks.
- Component-scoped CSS Modules.
- Consistent code formatting.
- Accessible form validation.
- Error and loading state management.
- Feature-based Git branches.
- Descriptive commits and pull requests.

## Deployment

RentalCar is deployed on Vercel.

**Live application:** [rental-car-five-inky.vercel.app](https://rental-car-five-inky.vercel.app/)

The production environment uses the public car rental API configuration
as described in the Environment Variables section.

## Project Information

|              |                                 |
| ------------ | ------------------------------- |
| Project      | RentalCar                       |
| Project Type | Individual technical assessment |
| Development  | Frontend web application        |
| Design       | GoIT Figma design               |
| Language     | English                         |
| Backend      | External GoIT REST API          |

## Author

### Roman Drok

Junior Full Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-rookglli-181717?style=for-the-badge&logo=github)](https://github.com/rookglli)

Developed as part of the GoIT Full Stack Development program.

---

<div align="center">

**RentalCar**

Built with Next.js, TypeScript and TanStack Query.

</div>

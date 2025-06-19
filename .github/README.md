# Camera Management System

A responsive frontend application that interfaces with a Camera Management API. The application allows users to manage cameras and view demographic analytics data collected by these cameras.

## Features

- **Camera List Page**: Paginated view of cameras with search and filtering capabilities
- **Camera Detail Page**: Comprehensive view of camera information
- **Camera Update Functionality**: Interface for updating camera details with validation
- **Demographics Configuration**: Create or edit demographics configuration for cameras
- **Demographics Results & Analytics**: Data visualization for demographic insights

## Technical Implementation

- Built with Next.js 14+ using App Router
- TypeScript for type safety
- TanStack Query (React Query) for data fetching and caching
- Responsive design with Tailwind CSS
- Form handling with React Hook Form + Zod validation
- Data visualization using Chart.js
- Optimistic UI updates
- SSR rendering for improved performance

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone this repository
2. Install the dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open http://localhost:3000 in your browser

## Project Structure

- `/src/app`: Next.js App Router routes
- `/src/components`: React components
  - `/ui`: Reusable UI components
  - `/cameras`: Camera-related components
  - `/demographics`: Demographics-related components
- `/src/lib`: Utility functions and API client
- `/src/types`: TypeScript type definitions

## Assumptions & Design Decisions

1. Used App Router for better SEO and initial load performance
2. Implemented infinite loading for camera list to improve performance with large datasets
3. Added skeleton loading states for better perceived performance
4. Separated concerns with modular components for better maintainability
5. Used TanStack Query for efficient data fetching and caching

## Screenshots

Screenshots of the application are attached in the PR.

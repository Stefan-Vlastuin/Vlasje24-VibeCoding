# Overview

Vlasje24 is a modern web application for displaying and managing music charts, similar to Billboard Hot 100 or other music ranking systems. The application displays a weekly "Top 24 Most Popular Songs" chart with features like song rankings, position changes, artist information, chart history, and audio previews.

The application is built as a full-stack React application with Express.js backend, designed to showcase music chart data with an elegant, dark-themed UI and comprehensive navigation between different chart weeks and song details.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side is built with **React** using modern patterns and libraries:

- **React Router**: Uses Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: Shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for consistent theming
- **Build Tool**: Vite for fast development and optimized production builds

The frontend follows a component-based architecture with:
- Page components for different routes (Home, Archive, Song Details, Artist Details)
- Reusable UI components (ChartEntry, AudioPlayer, ChartHeader, etc.)
- Custom hooks for shared functionality
- Responsive design optimized for both desktop and mobile

## Backend Architecture

The server uses **Express.js** with TypeScript:

- **API Design**: RESTful API with endpoints for charts, songs, and related data
- **Storage Interface**: Abstract storage interface (`IStorage`) with in-memory implementation
- **Data Modeling**: Strongly typed schemas using Drizzle ORM
- **Development Setup**: Vite integration for development mode with HMR support

Key architectural decisions:
- **Abstract Storage Pattern**: The `IStorage` interface allows for easy swapping between different data persistence layers
- **In-Memory Storage**: Current implementation uses `MemStorage` for development/testing, easily replaceable with database storage
- **Type Safety**: Shared TypeScript schemas between frontend and backend ensure consistency

## Data Storage Design

Currently implements an in-memory storage system with plans for database integration:

- **Schema Design**: Uses Drizzle ORM schemas for type-safe data modeling
- **Database Ready**: Drizzle configuration set up for PostgreSQL with migration support
- **Data Relationships**: Properly modeled relationships between charts, songs, chart entries, and exited songs

Core entities:
- **Charts**: Weekly chart releases with metadata
- **Songs**: Track information including title, artist, album art, and preview URLs
- **Chart Entries**: Song positions within charts with trend data
- **Exited Songs**: Tracks that dropped out of current charts

## Authentication and Authorization

Currently no authentication system is implemented. The application is designed as a public music chart display system.

# External Dependencies

## Database Integration

- **Drizzle ORM**: Type-safe database schema and query builder
- **PostgreSQL**: Configured as the target database (via Neon serverless)
- **Database Migrations**: Set up with Drizzle Kit for schema management

## UI and Styling

- **Shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Chart Visualization

- **Recharts**: React charting library for displaying song position history and trends

## Audio Features

- **Native HTML5 Audio**: For song preview playback functionality

## Development Tools

- **Vite**: Build tool and dev server
- **TypeScript**: Type safety across the application
- **React Query**: Server state management and caching
- **Date-fns**: Date formatting and manipulation

## Hosting and Deployment

- **Replit Integration**: Configured for Replit development environment
- **Static Asset Serving**: Express serves the built React application in production

The application architecture is designed for scalability and maintainability, with clear separation between concerns and a modular approach that allows for easy feature additions and modifications.
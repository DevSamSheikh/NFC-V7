# RestoCash Point of Sale System

## Overview

RestoCash is a modern restaurant Point of Sale (POS) system built as a full-stack web application. It features a membership-based cashback system, comprehensive order management, and an admin dashboard for restaurant operations. The system supports multiple payment methods including member card balance, payroll deduction, and cash payments.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Component Structure**: Organized into pages, components, and reusable UI components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **Authentication**: JWT-based authentication for admin access
- **Password Hashing**: bcrypt for secure password storage
- **Session Management**: PostgreSQL session store

### Development Setup
- **Monorepo Structure**: Client, server, and shared code in a single repository
- **Hot Reload**: Vite development server with HMR
- **TypeScript**: Strict type checking across the entire codebase
- **Path Aliases**: Configured for clean imports (@/, @shared/)

## Key Components

### Member Management System
- **Card-based Authentication**: Each member has a unique card number and PIN
- **Encrypted URLs**: Secure member profile access via encrypted URLs
- **Membership Tiers**: Solo, Family, and VIP plans with different benefits
- **Balance Tracking**: Member card balance and cashback accumulation
- **PIN Validation**: 4-digit PIN authentication for transactions

### Menu Management
- **Category-based Organization**: Menu items organized by categories with icons
- **Stock Management**: Real-time inventory tracking
- **Price Management**: Decimal precision pricing with availability status
- **Image Support**: Optional menu item images

### Transaction Processing
- **Multiple Payment Methods**: Card balance, payroll deduction, cash
- **Split Payments**: Support for combining different payment methods
- **Cashback System**: Automatic cashback calculation and application
- **Invoice Generation**: PDF invoice generation with detailed line items
- **Tax Calculation**: Configurable tax rates

### Admin Dashboard
- **Member Statistics**: Overview of membership metrics and balances
- **Transaction History**: Complete transaction tracking and reporting
- **Menu Management**: Add, edit, and manage menu items and categories
- **Settings Management**: Configurable system settings

## Data Flow

### Order Processing Flow
1. **Menu Selection**: Staff selects items from categorized menu
2. **Cart Management**: Items added to cart with quantity tracking
3. **Member Identification**: Card scan or manual entry to identify member
4. **PIN Validation**: Secure PIN verification for member authentication
5. **Payment Processing**: Support for multiple payment methods
6. **Transaction Recording**: All transactions logged with detailed information
7. **Invoice Generation**: PDF receipt generation and member profile updates

### Member Authentication Flow
1. **Card Scan**: NFC, QR code, or manual card number entry
2. **Member Lookup**: Database query to find member by card number
3. **PIN Verification**: Secure PIN validation against hashed stored PIN
4. **Session Management**: Temporary session for transaction duration
5. **Profile Access**: Encrypted URL generation for member profile access

## External Dependencies

### Frontend Dependencies
- **UI Components**: Radix UI primitives for accessible components
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **PDF Generation**: jsPDF for client-side PDF creation
- **Encryption**: crypto-js for URL encryption
- **Form Handling**: React Hook Form with Zod validation

### Backend Dependencies
- **Database**: Neon PostgreSQL serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: jsonwebtoken for JWT handling
- **Password Security**: bcrypt for password hashing
- **Session Storage**: connect-pg-simple for PostgreSQL sessions
- **Validation**: Zod for runtime type validation

### Development Tools
- **TypeScript**: Strict type checking and enhanced developer experience
- **Vite**: Fast build tool with HMR support
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS

## Deployment Strategy

### Build Process
- **Client Build**: Vite builds optimized React application to `dist/public`
- **Server Build**: ESBuild bundles server code to `dist/index.js`
- **Asset Handling**: Static assets served from build directory
- **Environment Variables**: Database URL and JWT secret configuration

### Production Setup
- **Single Process**: Express server serves both API and static files
- **Database Migrations**: Drizzle migrations applied via `db:push` command
- **Environment Configuration**: Production environment variables for database and secrets
- **Static File Serving**: Express serves built React application for production

### Development Workflow
- **Development Server**: Concurrent client and server development with Vite proxy
- **Hot Module Replacement**: Real-time updates during development
- **Type Checking**: Continuous TypeScript validation
- **Database Schema**: Shared schema definitions between client and server
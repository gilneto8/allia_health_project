# Patient Notes System

A full-stack application for managing patient medical notes. Built with Next.js 16, TypeScript, and PostgreSQL.

## Features

- CRUD patients
- CRUD notes

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL 16 (Docker)
- **Validation**: Zod
- **Styling**: CSS Modules
- **Containerization**: Docker + Docker Compose

## Prerequisites

- [Docker](https://www.docker.com/get-started) (v20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (v2.0+)

## Quick Start

1. **Clone the repository**
   ```bash
   cd /home/gil/Documents/Projects/4_ARCHIVE/allia_health_project
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

3. **Start the application**
   ```bash
   docker-compose up --build
   ```

4. **Access the application**
   - Open your browser to [http://localhost:3000](http://localhost:3000)

## Architecture

This application follows **Clean Architecture** principles:

1. **Domain Layer** (`src/lib/domain/`): Core business entities
2. **Data Layer** (`src/lib/db/`): Database connection and repositories
3. **Service Layer** (`src/lib/services/`): Business logic and use cases
4. **API Layer** (`src/app/api/`): HTTP endpoints
5. **Presentation Layer** (`src/app/`, `src/components/`): UI components

**Benefits:**
- Separation of concerns
- Testable business logic
- Easy to swap implementations (e.g., change database)
- Type safety throughout the stack

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_USER` | PostgreSQL username | `postgres` |
| `POSTGRES_PASSWORD` | PostgreSQL password | `postgres` |
| `POSTGRES_DB` | Database name | `patient_notes` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:postgres@postgres:5432/patient_notes` |
| `NODE_ENV` | Node environment | `development` |

## Potential Improvements

### Security & Authentication
- Add user authentication (JWT, OAuth)
- Role-based access control (doctors, nurses, admins)
- Audit logging for HIPAA compliance
- Encrypt sensitive patient data at rest

### Features
- **Search**: Full-text search across note content
- **Filtering**: Filter by date range, note type
- **Pagination**: Handle large volumes of notes efficiently
- **Rich Text**: Support formatted text, images, attachments
- **Real-time Updates**: WebSocket support for collaborative editing
- **Export**: PDF/CSV export functionality
- **Tags/Categories**: Organize notes by type (diagnosis, treatment, etc.)

### Technical Enhancements
- **Caching**: Redis for frequently accessed data
- **Rate Limiting**: Prevent API abuse
- **API Versioning**: Support multiple API versions
- **GraphQL**: Alternative to REST API
- **Monitoring**: Application performance monitoring (APM)
- **Testing**: Unit, integration, and E2E tests
- **CI/CD**: Automated testing and deployment pipeline
- **Database Migrations**: Version-controlled schema changes
- **Backup Strategy**: Automated database backups

### UI/UX
- **Accessibility**: WCAG 2.1 AA compliance
- **Mobile App**: React Native companion app
- **Offline Support**: Progressive Web App (PWA)
- **Notifications**: Email/SMS alerts for important updates
- **Theming**: Light/dark mode toggle, custom themes

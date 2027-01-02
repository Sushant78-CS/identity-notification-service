# Identity Notification Service

A standalone notification microservice for the **Identity – Digital College Identity & Campus Access Platform**.

The service handles push notifications, email delivery, device token management, notification delivery tracking, and automatic retry processing.

## Tech Stack

- **Runtime:** Bun
- **Backend:** Express 5
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Drizzle ORM
- **Push Notifications:** Firebase Admin SDK (FCM)
- **Validation:** Zod
- **Logging:** Pino

## Features

- Push notifications using Firebase Cloud Messaging.
- Email notification support.
- Device token registration and management.
- Individual device deactivation.
- Deactivation of all devices belonging to a user.
- Notification delivery tracking.
- Automatic retry handling for temporary FCM failures.
- Invalid device token detection and deactivation.
- Scheduled background jobs.
- Protected service-to-service API endpoints.

## Architecture

The notification service operates independently from the main Spring Boot backend.

- **Spring Boot Backend:** Handles authentication, authorization, business logic, and notification triggers.
- **Notification Service:** Handles push delivery, email delivery, device tokens, and delivery retries.
- **PostgreSQL:** Stores device tokens, notifications, and delivery records.
- **Firebase Cloud Messaging:** Delivers push notifications to mobile devices.

The mobile application never accesses the notification service's private API key directly. All communication is routed through the authenticated Spring Boot backend.

## Project Structure

```text
src/
├── config/
├── database/
│   ├── migrations/
│   └── schema/
├── middleware/
├── modules/
│   ├── devices/
│   ├── email/
│   ├── health/
│   └── push/
├── scheduler/
├── app.ts
└── server.ts
```

## Getting Started

### Prerequisites

- Bun
- PostgreSQL
- Firebase project with Cloud Messaging enabled

### Installation

```bash
bun install
```

### Environment Configuration

Create a `.env` file and configure the required environment variables.

```env
PORT=3000
NODE_ENV=development

DATABASE_URL=

SERVICE_API_KEY=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

### Database Migration

```bash
bun run db:generate
bun run db:migrate
```

### Start Development Server

```bash
bun run dev
```

## Available Scripts

| Command               | Description                  |
| --------------------- | ---------------------------- |
| `bun run dev`         | Start development server     |
| `bun run start`       | Start production server      |
| `bun run db:generate` | Generate database migrations |
| `bun run db:migrate`  | Run database migrations      |
| `bun run db:studio`   | Open Drizzle Studio          |

## Security

- Service-to-service authentication using a private API key.
- No private service credentials exposed to the mobile application.
- User authorization remains the responsibility of the Spring Boot backend.
- Invalid FCM registration tokens are automatically deactivated.

## Part of the Identity Platform

**Identity** is a digital college identity and campus access platform designed to simplify student identification, campus operations, and communication.

This repository contains the independent notification infrastructure used by the platform.

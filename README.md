# Task Management System

A full-stack task management application built with Next.js, TypeScript, Prisma, MySQL, and JWT-based authentication.

## Overview

This project allows users to register, log in, and manage personal tasks from a dashboard. The frontend and backend both live inside the Next.js app, with Prisma handling database access and JWT cookies handling authentication.

## Features

- User registration and login
- JWT authentication with an HTTP-only cookie
- Protected API routes
- Create, read, update, and delete tasks
- Toggle task completion
- Filter tasks by status
- Search tasks by title
- Paginated task listing
- Responsive UI with Tailwind CSS
- Toast notifications with `react-hot-toast`

## Tech Stack

- Next.js 16
- React 18
- TypeScript
- Prisma ORM
- MySQL
- `jsonwebtoken`
- `bcryptjs`
- Tailwind CSS
- `react-hot-toast`

## Project Structure

```text
app/
  api/
    auth/
      login/route.ts
      logout/route.ts
      me/route.ts
      register/route.ts
    tasks/
      route.ts
      [id]/route.ts
      [id]/toggle/route.ts
  dashboard/page.tsx
  login/page.tsx
  register/page.tsx
  layout.tsx
  page.tsx
  providers.tsx
components/
  TaskFilters.tsx
  TaskForm.tsx
  TaskList.tsx
lib/
  auth.ts
  auth-context.tsx
  prisma.ts
prisma/
  schema.prisma
```

## Authentication

- Passwords are hashed with `bcryptjs`
- Login generates a JWT valid for 7 days
- The JWT is stored in an `auth-token` HTTP-only cookie
- Protected routes read the user from that cookie
- Logout clears the cookie

## Database Schema

### User

- `id`
- `email`
- `passwordHash`
- `createdAt`

### Task

- `id`
- `userId`
- `title`
- `description`
- `status`
- `completed`
- `createdAt`
- `updatedAt`

Task statuses:

- `PENDING`
- `IN_PROGRESS`
- `COMPLETED`

## API Routes

### Auth Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Task Routes

- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `POST /api/tasks/:id/toggle`

Supported query parameters for `GET /api/tasks`:

- `page`
- `limit`
- `status`
- `search`

## Environment Variables

Create a `.env` file with:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="your-long-random-secret"
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure the `.env` file.

3. Push the Prisma schema to your database:

```bash
npx prisma db push
```

4. Generate the Prisma client:

```bash
npx prisma generate
```

5. Start the development server:

```bash
npm run dev
```

6. Open `http://localhost:3000`

## Available Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production server
- `npm run lint` - run linting

## Notes

- The home page redirects users to `/dashboard` or `/login` based on auth state
- Task records are scoped to the authenticated user in the API layer
- The dashboard supports search, filtering, pagination, editing, deletion, and completion toggling

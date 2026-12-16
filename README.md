# Slack Clone

A real-time team chat app with workspaces, channels and direct messages, built with NestJS, GraphQL, Socket.IO, RabbitMQ and React.

## Features

- Sign up and sign in with JWT authentication and bcrypt-hashed passwords
- Email verification token sent on sign-up
- Workspaces: create, rename, delete, invite members, join with a 6-character code
- Channels inside each workspace, created by the workspace admin
- Real-time messaging over Socket.IO, with message history loaded through GraphQL
- Private direct messages between workspace members
- Rich-text messages (Quill editor) and image uploads to AWS S3 via presigned URLs
- Role checks: only admins can update or delete a workspace, add members or add channels

## Tech stack

| Layer | Technology |
|---|---|
| Backend | NestJS 12, GraphQL (Apollo Server, code-first), TypeORM, MySQL |
| Real-time | Socket.IO (NestJS WebSocket gateway) |
| Messaging | RabbitMQ (NestJS microservices) |
| Email | Nodemailer (SMTP) |
| Storage | AWS S3 presigned uploads |
| Frontend | React 19, Vite, Apollo Client, socket.io-client, React Router |
| UI | Tailwind CSS 4, Base UI, Quill |

## Architecture

```
React (Vite)
  ├── GraphQL (HTTP)  ──►  NestJS API  ──►  MySQL (TypeORM)
  ├── Socket.IO       ──►  WebSocket gateway
  └── S3 (direct upload with presigned URL)

NestJS API ── sendMail event ──► RabbitMQ (app_queue) ──► Mail consumer ──► SMTP
```

- **GraphQL API**: handles authentication, workspaces, channels, members, direct-message setup and paginated message history. A global response interceptor wraps every result in `{ success, message, data }`.
- **Socket.IO gateway**: clients join a room per channel. When a user sends a message, the gateway checks access, saves the message and broadcasts it to everyone in that room. Connections are authenticated with the same JWT as the API.
- **RabbitMQ**: the API does not send emails itself. On sign-up, or when a member is added to a workspace, it publishes a `sendMail` event to the `app_queue` queue. A consumer in the same app picks it up and sends the email through SMTP. This keeps slow email delivery out of the request, so users never wait for the mail server.
- **Direct messages**: stored as hidden channels that belong to exactly two members, so they reuse the same message storage, history and real-time code. Only those two members can read or join them.
- **Image uploads**: the frontend asks the API for a presigned S3 URL and uploads the file straight to S3, so image data never passes through the server.

## Project structure

```
slack-website-backend/      NestJS API
  src/auth                sign up, sign in, email verification
  src/workspace           workspaces, members, join codes
  src/channel             channels and direct-message channels
  src/message             message history, S3 presigned URLs
  src/websocket           Socket.IO gateway
  src/rabbitmq, src/mail  email queue producer and consumer
slack-website-frontend/   React app
  src/pages               routes (auth, home, workspace, channel, direct message)
  src/components          atoms / molecules / organisms (atomic design)
  src/hooks, src/context  data fetching and shared state
```

## Setup

### Requirements

- Node.js 20+
- MySQL 8
- RabbitMQ (easiest with Docker)

### 1. Start RabbitMQ

```bash
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management
```

### 2. Create the database

```sql
CREATE DATABASE slack;
```

Tables are created automatically on first start (TypeORM `synchronize`).

### 3. Backend

```bash
cd slack-website-backend
cp .env.example .env    # fill in your DB, JWT and mail settings
npm install
npm run start:dev
```

The API runs on http://localhost:3000/graphql.

### 4. Frontend

```bash
cd slack-website-frontend
npm install
npm run dev
```

Open http://localhost:5173.

### Environment variables

| Variable | Purpose |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE` | MySQL connection |
| `JWT_SECRET` | Signs login tokens |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS` | SMTP account for emails |
| `ENABLE_EMAIL_VERIFICATION` | Set to `false` to skip sending verification emails |
| `APP_LINK` | Base URL used in email links |
| `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_BUCKET_NAME` | S3 image uploads (optional) |

Frontend (`slack-website-frontend/.env`):

| Variable | Purpose |
|---|---|
| `VITE_BACKEND_API_URL` | GraphQL endpoint |
| `VITE_BACKEND_SOCKET_URL` | Socket.IO server |

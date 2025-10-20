## Clinical Notes Manager - Server

![Node.js](https://img.shields.io/badge/Node.js-22.20-555555?logo=node.js&logoColor=white&labelColor=6DA55F) ![npm](https://img.shields.io/badge/npm-10.9.3-555555?logo=npm&logoColor=fff&labelColor=CB3837) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-555555?logo=typescript&logoColor=fff&labelColor=3178C6) ![Express.js](https://img.shields.io/badge/Express.js-5.0.3-555555.svg?logo=express&logoColor=%2361DAFB&labelColor=%23404d59) ![Redis](https://img.shields.io/badge/Redis-8.0.3-555555.svg?logo=redis&logoColor=white&labelColor=%23DD0031) ![Postgres](https://img.shields.io/badge/Postgres-17.5-555555.svg?logo=postgresql&logoColor=white&labelColor=%23316192) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white) ![ChatGPT](https://img.shields.io/badge/ChatGPT-74aa9c?logo=openai&logoColor=white) ![Jest](https://img.shields.io/badge/Jest-C21325?logo=jest&logoColor=ffffff&labelColor=C21325) ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

This project is an Express API that powers a clinical note management tool. It allows users to create, list, and view clinical notes related to patients. Notes can be generated automatically from text or audio inputs using an AI-powered service.

This repository includes the backend implementation along with supporting artifacts such as wireframes, the visual sitemap, the database diagram, and the API contract, all located in the the [docs/](./docs/) directory.

---

## Features

The core functionality of the application includes the following:

- **Create new clinical notes**, either by typing text or uploading an audio recording.
  - Audio files are automatically transcribed to text.
  - Optionally, an AI-generated summary or structured version (e.g., SOAP format) is stored with the note.

- **List existing notes** showing patient name, creation date, status, and a short preview.
- **View note details** with the full content, optional summary, and patient information.

---

## Main Technologies

- Node.js 22.20 + TypeScript 5.9
- Express 5
- OpenAI
- PostgreSQL 17.5 + Prisma
- Redis 8.0.3
- BullMQ
- Socket.IO
- multer
- winston + morgan
- Zod
- ESLint + Prettier + husky + lint-staged
- Jest + Supertest
- PM2
- Docker + Docker Compose

---

## Start the server

### Set environment variables

You can start the server in one of two ways:

- **In containers** using Docker and Docker Compose.
- **Locally** with Node.js 22, PostgreSQL 17 and Redis 8 (wrapper included).

Before starting the server, copy `.env.example` to `.env` at the project root and fill in the following environment variables:

```
# Port that exposes the Spring Boot server
SERVER_PORT=

# React app URL
CLIENT_URL=http://localhost:5173

# Node environment: dev | prod
NODE_ENV=

# Port that exposes the Spring Boot server
SERVER_PORT=

# Log level: error | warn | info | http | verbose | debug | silly
# Use http to log requests
LOG_LEVEL=http

# PostgreSQL database name
POSTGRES_DBNAME=

# PostgreSQL database username
POSTGRES_USERNAME=

# PostgreSQL database password
POSTGRES_PASSWORD=

# PostgreSQL database URL: postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA
DATABASE_URL=

# Redis database password
REDIS_PASSWORD=

# Redis database URL: redis://:REDIS_PASSWORD@localhost:REDIS_PORT/REDIS_DATABASE_NAME
REDIS_URL=

# OpenAI API key: Find or create yours at: https://platform.openai.com/api-keys
OPENAI_API_KEY=

# List of OpenAI models: https://platform.openai.com/docs/models
# OpenAI model used to summarize note contents: gpt-4o is recommended
OPENAI_SUMMARIZE_MODEL=

# OpenAI model used to summarize note contents: gpt-4o-mini-transcribe is recommended
OPENAI_TRANSCRIBE_MODEL=

# React app URL
CLIENT_URL=http://localhost:5173
```

### Run in containers

Build and start the server, background workers, and databases from the project root:

```bash
docker compose up --build -d
```

The compose setup will automatically seed the database with patients on first run.

#### Other command

Stop all containers and remove associated volumes:

```bash
docker compose down -v
```

### Run locally

1. Install project dependencies:

```bash
npm i
```

2. Make sure the databases defined in your `.env` are running and accessible
3. Generate the Prisma client:

```bash
npm run prisma:generate
```

4. Apply the database migrations:

```bash
npx prisma migrate dev
```

5. Seed the database:

```bash
npx prisma migrate dev
```

6. Start the server and workers in development mode:

```bash
npm run dev
```

6A. Alternatively, run the server in production mode:

```bash
npm run build
export $(grep -v '^#' .env | xargs)
npm start
```

#### Other commands

- Suspend all running processes: `npm run stop`
- Stop and remove all processes: `npm run delete`
- Run tests: `npm test`
- Run tests and watch for changes: `npm test:watch`
- Lint the project: `npm run lint`
- Automatically fix linting issues: `npm run lint:fix`
- Generate the Prisma client: `npm run prisma:generate`
- Apply pending database migrations: `npm run prisma:generate`

#### Useful endpoints

After starting the server, you can access a few helpful routes for monitoring and diagnostics:

- `/jobs`: Monitor background jobs dashboard
- `/health`: Confirm that the server is up and responding

The base URL is: http://localhost:\${SERVER_PORT}

### Documentation

#### Wireframes (mobile)

##### List notes

![List notes](docs/wireframes/notes-list_mobile.jpg)

##### Create note from text

![Create note from text](docs/wireframes/add-note-text_mobile.jpg)

##### Create note from audio

![Create note from audio](docs/wireframes/add-note-audio_mobile.jpg)

##### View note details

![View note](docs/wireframes/note-details_mobile.jpg)

#### Database Diagram

![Database diagram](docs/db-diagram.jpg)

#### API Contract

- [API contract](docs/API-design.md)

#### Visual Sitemap

![Visual Sitemap](docs/sitemap.jpg)

#### Main Flows

##### Create note from text

![Flow to create note from text](docs/create-note-from-text.jpg)

##### Create note from audio

![Flow to create note from audio](docs/create-note-from-audio.jpg)

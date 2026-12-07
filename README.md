# Notes API

A small REST API for creating, listing, viewing and deleting notes. Built with Hono, Drizzle ORM, SQLite and Valibot, and tested with Vitest.

## Routes

| Method | Path          | What it does                         |
|--------|---------------|--------------------------------------|
| GET    | `/`           | Health check                         |
| POST   | `/notes`      | Create a note (title is required)    |
| GET    | `/notes`      | List all notes                       |
| GET    | `/notes/:id`  | Get one note, or 404 if missing      |
| DELETE | `/notes/:id`  | Delete a note, or 404 if missing     |

## Getting started

Install the dependencies:

```bash
npm install
```

Create the database table:

```bash
npx drizzle-kit push --config=drizzle.config.ts
```

Start the server:

```bash
npx tsx src/index.ts
```

The API runs at `http://localhost:3000`.

## Running the tests

```bash
npm test
```

## Project structure

- `src/app.ts`: builds the app and its routes
- `src/index.ts`: starts the server
- `src/routes/notes.ts`: the notes routes
- `src/db/`: database connection and table schema
- `src/app.test.ts`: tests for every route
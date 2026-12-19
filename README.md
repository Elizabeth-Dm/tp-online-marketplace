# tp-online-marketplace

## Database migrations

Database migrations are applied automatically in production. In development you should run them manually from backend root:
`psql "database_name" -U <user_name> -h localhost -v ON_ERROR_STOP=1 -f migrations/<file_name>.sql`

## Technical stack

- Backend: `Rust` (axum, sqlx, jsonwebtoken, tower-http)
- Frontend: `Preact with TypeScript` served behind nginx
- Database: `PostgreSQL`

## Prerequisites

Make your local `.env` accordingly to `.env.example` at project's root.

## Run containers

The repository is public, so `docker login` is not required. Ensure `.env` sets `DOCKERHUB_USER=nvlveu`, `DOCKERHUB_REPO=online-marketplace` as `.env.example`.

```bash
# Pull images
docker compose pull

# And start them without building
docker compose up -d --no-build
```

Or pull images directly:

```bash
docker pull nvlveu/online-marketplace:backend-1.0.0
docker pull nvlveu/online-marketplace:nginx-1.0.0
```

### Notes

`docker-compose.yaml` overrides DATABASE_URL (`postgres://${DB_USERNAME}:${DB_PASSWORD}@db:5432/${DB_NAME}`) and `DB_HOST=db` inside the backend container.

```bash
# Build and start
docker compose up -d --build

# Tail service logs
docker compose logs -f backend nginx

# Stop containers, keep pg_data volume
docker compose down

# Stop containers and wipe pg_data volume
docker compose down -v
```

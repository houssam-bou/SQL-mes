# Campus Academy — SQL practice

A small PostgreSQL database for learning SQL. Five tables, sample data, an ERD, and questions that start simple and then add filtering, ordering, calculating, grouping, and joining.

## Files

| File | Purpose |
| --- | --- |
| `docker-compose.yml` | Starts PostgreSQL |
| `create.sql` | Creates the 5 tables |
| `insert.sql` | Loads sample rows |
| `erd.png` | Entity relationship diagram |
| `queries.sql` | Practice questions in English (write your answers there) |
| `queries_fr.sql` | Practice questions in French (write your answers there) |

## Start the database

```bash
docker compose up -d
```

Connection details:

- Host: `localhost`
- Port: `5432`
- Database: `appdb`
- User: `postgres`
- Password: `postgres`

## Load the schema and data

```bash
docker exec -i postgres psql -U postgres -d appdb < create.sql
docker exec -i postgres psql -U postgres -d appdb < insert.sql
```

On Windows PowerShell:

```powershell
Get-Content create.sql | docker exec -i postgres psql -U postgres -d appdb
Get-Content insert.sql | docker exec -i postgres psql -U postgres -d appdb
```

Then open `queries.sql` or `queries_fr.sql` and answer the questions in order.

## Schema in one sentence

Departments employ teachers, teachers teach courses, and students join courses through enrollments.

# Exo 2.2 - MEAN Books

## Stack
- MongoDB (Docker)
- Express + Node (`backend/`)
- Angular (`frontend/`)

## Book model
- `title`: String (required)
- `author`: String (required)
- `price`: Number
- `publishedDate`: Date

## Start MongoDB + Mongo Express
```bash
cd "exo 2.2"
docker compose up -d
```

Mongo Express UI:
- URL: `http://localhost:8082`
- login: `admin`
- password: `admin123`

## Start backend
```bash
cd "exo 2.2/backend"
cp .env.example .env
npm run dev
```

## Start Angular frontend
```bash
cd "exo 2.2/frontend"
npm start
```

Frontend URL: `http://localhost:4200`
Backend API URL: `http://localhost:3000/api/books`

## API routes
- `GET /api/books`
- `POST /api/books`
- `PATCH /api/books/:id`
- `DELETE /api/books/:id`

# Node.js Express REST API

Simple Express REST API with health checks, JSON parsing, common middleware, item CRUD routes, and centralized error handling.

## Requirements

- Node.js 18 or newer
- npm

## Setup

```bash
npm install
copy .env.example .env
npm run dev
```

PowerShell may block `npm.ps1` on this machine. If that happens, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Endpoints

- `GET /health` - service health check
- `GET /api/items` - list items
- `GET /api/items/:id` - get one item
- `POST /api/items` - create an item
- `PUT /api/items/:id` - update an item
- `DELETE /api/items/:id` - delete an item

Example create request:

```bash
curl -X POST http://localhost:3000/api/items ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Notebook\",\"description\":\"A lined notebook\"}"
```

# Education Online Course Platform – Blog Backend

Express.js + MongoDB + Mongoose + JWT auth. Supports users, posts, and comments with role-based access (Admin, Editor, User).

## Quick Start

1. **Install dependencies**
```bash
npm install
```
2. **Copy env and edit**
```bash
cp .env.example .env
# update MONGODB_URI and JWT_SECRET
```
3. **Run (dev)**
```bash
npm run dev
```
4. **Run (prod)**
```bash
npm start
```

## API Overview

- **Auth**
  - `POST /api/auth/register` – { username, email, password } (role optional; default `user`)
  - `POST /api/auth/login` – { email, password }
- **Posts**
  - `POST /api/posts` – Admin/Editor (create)
  - `GET /api/posts` – list all posts
  - `GET /api/posts/:id` – get one
  - `PUT /api/posts/:id` – Admin/Editor (update)
  - `DELETE /api/posts/:id` – Admin only (delete)
- **Comments**
  - `POST /api/comments/:postId` – add comment (auth required)
  - `GET /api/comments/:postId` – list comments of a post

## Roles
- `admin`, `editor`, `user` (default). Use JWT token in `Authorization: Bearer <token>` header.

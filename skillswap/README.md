# SkillSwap MVP

SkillSwap is a full-stack platform where students exchange skills for free.

## Tech stack
- Frontend: React + TailwindCSS + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt

## Project structure
```
skillswap/
  client/
    components/
    pages/
    services/
  server/
    controllers/
    routes/
    models/
    middleware/
```

## Setup
1. Install root dependencies:
   ```bash
   npm install
   ```
2. Install workspace dependencies:
   ```bash
   npm run install:all
   ```
3. Configure environment variables:
   - Copy `server/.env.example` to `server/.env`
   - Copy `client/.env.example` to `client/.env`
4. Start both apps:
   ```bash
   npm run dev
   ```

## API endpoints
- Auth: `POST /api/register`, `POST /api/login`
- Users: `GET /api/users`, `GET /api/users/:id`, `PUT /api/users/:id`
- Skills: `GET /api/skills`
- Swaps: `POST /api/swaps`, `GET /api/swaps`, `PUT /api/swaps/:id`
- Feedback: `POST /api/feedback`, `GET /api/feedback/:userId`

## Notes
- Passwords are hashed with bcrypt.
- JWT-protected routes require `Authorization: Bearer <token>`.
- Dashboard supports request management and feedback after completion.

# Backend App (MVC + MongoDB)

## Structure
```
backend-app/
├── config/
│   └── db.js          # MongoDB connection (Mongoose)
├── controllers/
│   ├── authController.js   # register, login
│   └── userController.js   # get/update/delete users
├── models/
│   └── userModel.js    # Mongoose User schema
├── routes/
│   ├── authRoutes.js
│   └── userRoutes.js   # protected by JWT middleware
├── middleware/
│   └── authMiddleware.js
├── server.js
└── .env.example
```

## Setup

1. Install dependencies
   ```
   npm install
   ```

2. Copy `.env.example` to `.env`:
   ```
   copy .env.example .env
   ```

3. Set `MONGO_URI` in `.env`:
   - Local MongoDB: `mongodb://127.0.0.1:27017/backend_app_db`
   - MongoDB Atlas (cloud, no local install needed): get the connection string from your Atlas cluster

4. Set a random `JWT_SECRET`.

5. Run the server:
   ```
   npm run dev
   ```

No manual table/schema creation needed — MongoDB creates the collection automatically on first insert.

## API Endpoints

| Method | Endpoint            | Auth required | Description         |
|--------|----------------------|----------------|----------------------|
| POST   | /api/auth/register   | No             | Create a new user    |
| POST   | /api/auth/login       | No             | Log in, get JWT      |
| GET    | /api/users             | Yes            | List all users        |
| GET    | /api/users/:id         | Yes            | Get one user           |
| PUT    | /api/users/:id         | Yes            | Update a user          |
| DELETE | /api/users/:id         | Yes            | Delete a user           |

For protected routes, send the token from login/register as:
`Authorization: Bearer <token>`

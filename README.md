# Finance Dashboard Backend API

Welcome to the Finance Dashboard Backend API repository. This assignment showcases a robust, scalable, and secure backend application built with Node.js, Express, and MongoDB.

## Architecture and Design Choices

- **MVC Pattern**: Codebase is structured following the Model-View-Controller paradigm. Separation of concerns makes it easy to maintain and test.
- **RESTful API**: Standardized JSON-based REST endpoints.
- **Data Persistence**: MongoDB with Mongoose ODM for structured, scalable schema modelling.
- **Security**: 
  - JWT token based authentication.
  - Role-based Access Control (Admin, Analyst, Viewer).
  - Rate limiting, Helmet (HTTP header protection) to prevent basic attacks.
  - Password hashing via bcrypt.
- **Error Handling**: Centralized error middleware for standardizing error responses (catch blocks simply pass exceptions to `next(err)`).
- **Advanced Querying**: Using Mongoose features, endpoints like GET `/api/v1/transactions` support pagination, sorting, limit and filtering using `$gt`, `$gte`, etc. natively.

## Directory Structure
```
finance-dashboard-backend/
├── .env                  # Environment Variables
├── server.js             # Main entry point 
├── src/
│   ├── app.js            # Express app setup and middleware
│   ├── config/           # Database config
│   ├── controllers/      # Route logic handlers
│   ├── middleware/       # Custom middleware (auth, error)
│   ├── models/           # Mongoose schemas
│   └── routes/           # Express routers
```

## Setup and Run Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (Running locally on `mongodb://127.0.0.1:27017` or update the `.env` URL if using MongoDB Atlas)

### Steps
1. Install dependencies
   ```bash
   npm install
   ```

2. Environment Variables
   Check the `.env` file included in root for default configuration. Example:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://127.0.0.1:27017/finance_dashboard
   JWT_SECRET=this_is_a_very_secret_key_for_development_purposes
   JWT_EXPIRES_IN=30d
   ```

3. Start server
   For development with auto-reload (using nodemon):
   ```bash
   npm run dev
   ```
   Or for production/standard start:
   ```bash
   npm start
   ```

## Roles & Permissions Matrix
| Role | Manage Users | Create TX | Edit/Delete TX | View TXs | View Dashboard |
|---|---|---|---|---|---|
| Admin | Yes | Yes | Yes | Yes | Yes |
| Analyst | No | Yes | No | Yes | Yes |
| Viewer | No | No | No | Yes | Yes |

*TX = Transactions

## API Endpoints Overview
(Detailed Postman Collection/Swagger not included to keep repo lean, but endpoints are listed below)

### Auth
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login to get JWT
- `GET /api/v1/auth/me` - Get current user profile

### Users (Admin Only)
- `GET /api/v1/users`
- `POST /api/v1/users`
- `GET /api/v1/users/:id`
- `PUT /api/v1/users/:id`
- `DELETE /api/v1/users/:id`

### Transactions
- `GET /api/v1/transactions` - All roles (Accepts query params: `?type=income&amount[gte]=500&sort=-amount&limit=10&page=1`)
- `POST /api/v1/transactions` - Admin, Analyst
- `GET /api/v1/transactions/:id` - All roles
- `PUT /api/v1/transactions/:id` - Admin
- `DELETE /api/v1/transactions/:id` - Admin

### Dashboard
- `GET /api/v1/dashboard/summary` - Viewers, Analyst, Admin (Returns total income, total expenses, net balance, category wise map, and recent activities)

## Tradeoffs and Future Improvements
- Test suites (Jest/Supertest) were omitted for pure simplicity, but would be a critical addition before production.
- Joi validation layer could be added, currently relying heavily on Mongoose internal validation.

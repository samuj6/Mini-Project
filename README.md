# PranaSetu Backend API

## Overview
This is the Node.js/Express backend for the PranaSetu Health Companion web app.

## Project Structure
```
backend/
├── server.js          # Main Express server
├── package.json       # Dependencies
├── .env               # Environment variables
├── .gitignore         # Git ignore file
├── routes/
│   ├── health.js      # Health data endpoints
│   └── users.js       # User management endpoints
└── README.md          # This file
```

## API Endpoints

### Health Routes (`/api/health`)
- **GET** `/api/health/status` - Get backend status
- **POST** `/api/health/log` - Log health data (heartRate, bloodPressure, oxygenLevel, temperature)
- **GET** `/api/health/history/:userId` - Get user's health history

### User Routes (`/api/users`)
- **POST** `/api/users/register` - Register new user (email, password, fullName)
- **POST** `/api/users/login` - Login user (email, password)
- **GET** `/api/users/profile/:userId` - Get user profile
- **PUT** `/api/users/profile/:userId` - Update user profile

## Setup Instructions

### 1. Install Node.js
Download from https://nodejs.org/ (LTS version recommended)

### 2. Install Dependencies
```bash
cd backend
npm install
```

### 3. Run Backend
**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The backend will run on `http://localhost:5000`

## Testing API Endpoints

### Using Postman or Thunder Client:

**1. Register User:**
```
POST http://localhost:5000/api/users/register
Headers: Content-Type: application/json
Body:
{
  "email": "user@example.com",
  "password": "password123",
  "fullName": "John Doe"
}
```

**2. Login:**
```
POST http://localhost:5000/api/users/login
Headers: Content-Type: application/json
Body:
{
  "email": "user@example.com",
  "password": "password123"
}
```

**3. Log Health Data:**
```
POST http://localhost:5000/api/health/log
Headers: Content-Type: application/json
Body:
{
  "heartRate": 72,
  "bloodPressure": "120/80",
  "oxygenLevel": 98,
  "temperature": 37.2
}
```

**4. Get Health Status:**
```
GET http://localhost:5000/api/health/status
```

## Next Steps (Future Enhancements)

1. **Database Integration** - Connect MongoDB or PostgreSQL
2. **Password Hashing** - Use bcrypt for secure passwords
3. **Authentication** - Implement JWT tokens
4. **Validation** - Add input validation middleware
5. **Logging** - Add Winston or similar logging
6. **Testing** - Add Jest for unit tests
7. **Deployment** - Deploy to Heroku, AWS, or similar

## Notes

⚠️ **Current Limitations:**
- User data stored in memory (lost on restart)
- Passwords stored in plain text (security risk!)
- No authentication tokens
- No database persistence

These are for development/learning only. For production, implement proper security measures.

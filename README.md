# Chit Chat

A full-stack chat application built with Node.js, Express, and React.

## 📋 Project Structure

```
├── backend/           # Node.js/Express server
│   ├── src/
│   │   ├── controllers/    # Business logic
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middlewares/    # Custom middlewares
│   │   ├── discord/        # Discord bot integration
│   │   ├── config/         # Configuration files
│   │   ├── index.js        # Entry point
│   │   └── server.js       # Server setup
│   └── package.json
│
└── frontend/          # React with Vite
    ├── src/
    │   ├── pages/          # Page components
    │   ├── context/        # Context API
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app will run on `http://localhost:5173`

## 📦 Features

- User Authentication
- Service Management
- Discord Bot Integration
- User Dashboard
- API Routes for Auth, Users, and Services

## 🔗 API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/:id` - Get user by ID

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create a new service

## 🛠️ Tech Stack

- **Backend**: Node.js, Express, MongoDB (assumed)
- **Frontend**: React, Vite, Context API
- **Discord**: Discord.js Bot Integration

## 📝 Environment Variables

Create `.env` files in both `backend` and `frontend` directories as needed.

## 📄 License

This project is open source.

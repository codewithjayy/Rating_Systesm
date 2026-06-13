# Store Rating System

## Overview

Store Rating System is a full-stack web application that allows users to browse stores, submit ratings, and manage store-related information through role-based access control.

The application supports three user roles:

- Admin
- Store Owner
- User

The system is built using React, Node.js, Express.js, MySQL, Sequelize ORM, and JWT Authentication.

## Features

### Authentication & Authorization

- User Registration
- User Login
- JWT-based Authentication
- Password Hashing using bcrypt
- Protected Routes
- Role-Based Access Control (RBAC)

### Admin Features

- Dashboard Statistics
  - Total Users
  - Total Stores
  - Total Ratings

- View All Users
- View All Stores
- View All Ratings

### Store Owner Features

- View Assigned Store
- View Average Store Rating
- View Users Who Rated the Store

### User Features

- Search Stores
- Submit Ratings
- Update Ratings
- View Available Stores

## Technology Stack

### Frontend

- React.js
- React Router DOM
- Axios
- Vite

### Backend

- Node.js
- Express.js
- Sequelize ORM
- MySQL
- JWT
- bcryptjs
- express-validator

## Project Structure

store_rating_app/
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── server.js

frontend/
├── src/
│ ├── components/
│ ├── pages/
│ ├── services/
│ ├── routes/
│ ├── context/
│ └── utils/

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd Store-Rating-System
```

### Backend Setup

Navigate to backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

env
PORT=5000

DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating_app

JWT_SECRET=your_jwt_secret

Start backend server:

bash
npm run dev

### Frontend Setup

Navigate to frontend directory:

bash
cd frontend

Install dependencies:

bash
npm install

Run frontend:

bash
npm run dev

## Database

Create a MySQL database:

sql
CREATE DATABASE store_rating_app;

Update the database credentials inside the `.env` file before running the backend.

## Demo Credentials

### Admin

Email:ajay@gmail.com
Password:Admin@123

### Store Owner

Email:owner@gmail.com
Password:Owner@456

### User

Email:user@gmail.com
Password:User@123

## API Highlights

### Authentication

- POST /api/auth/register
- POST /api/auth/login
- PUT /api/auth/change-password

### Admin

- GET /api/admin/dashboard
- GET /api/admin/users
- GET /api/admin/stores
- GET /api/admin/ratings

### User

- GET /api/stores
- POST /api/ratings

### Owner

- GET /api/owner/dashboard

## Security

- JWT Authentication
- Password Hashing with bcrypt
- Protected Routes
- Role-Based Access Control
- Input Validation using express-validator

## Future Enhancements

- Store Images
- Pagination
- Sorting & Filtering
- Forgot Password Functionality
- Email Notifications
- Deployment Support

## Author

Ajay Kumar Prasad

GitHub: https://github.com/codewithjayy

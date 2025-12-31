# SMS Portal API

A RESTful API for managing SMS messages and users built with Express.js, TypeScript, and Prisma ORM.

## Setup & Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/database_name"
SERVER_PORT=3000
```

### 3. Database Setup
Run Prisma migrations:
```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Run Development Server
```bash
npm run dev
```

## API Endpoints

### SMS Routes
- `POST /sms/send` - Send a new SMS
- `GET /sms` - Get all SMS messages info
- `GET /sms/:id` - Get SMS info by ID
- `GET /sms/find/:receiver` - Get SMS by receiver phone

### User Routes
- `POST /users` - Create a new user
- `POST /users/login` - User login
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user by ID
- `DELETE /users/:id` - Delete user by ID
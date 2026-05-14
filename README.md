# Mini CRM - Lead Management System

A full-stack Client Lead Management System built with React, Node.js, Express, and MongoDB.

## Features
- **Admin Dashboard**: Overview of lead statistics and performance.
- **Lead Management**: Complete CRUD operations for leads.
- **Status Tracking**: Update lead status (New, Contacted, Converted) in real-time.
- **Advanced Filtering**: Search and filter leads by name, email, or status.
- **Authentication**: Secure admin login using JWT.
- **Modern UI**: Dark-themed, responsive design with Glassmorphism and animations.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Lucide React, Recharts, Axios.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt.

## Project Structure
```
CRM SYSTEM/
├── client/          # React Frontend
└── server/          # Node.js Backend
```

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed and running locally (or a MongoDB Atlas URI)

### Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add your configurations:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/mini_crm
   JWT_SECRET=your_secret_key
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Admin Credentials
To create your first admin user, you can use the `/api/auth/register` endpoint via Postman or add a script to seed the database.

Example Register Body:
```json
{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "password123"
}
```

## License
MIT

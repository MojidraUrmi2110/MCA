# Student Management System

## Project Description
The Student Management System is a mini project developed using React, Node.js, Express.js, and MongoDB.

This project allows users to manage student records easily. Users can add new student details, view all student records, and delete student records.

The application uses MongoDB to store student data permanently. React is used for the frontend, while Express.js and Node.js are used for the backend.

## Practical 10: MongoDB

### Aim
To connect an Express application with MongoDB and store data permanently using Mongoose.

### Features
- Connect Node.js with MongoDB.
- Create a Student Model using Mongoose.
- Perform CRUD operations using MongoDB.
- Store student records permanently.
- View stored data using MongoDB Atlas or MongoDB Compass.

## Practical 12: React with Express

### Aim
To connect the React frontend with the Express and MongoDB backend.

### Features
- Display student records from the backend API.
- Add new student records using a form.
- Delete student records.
- Fetch data from the Express API using React.
- Connect frontend and backend using CORS.
- Display data stored in MongoDB.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- Mongoose
- CORS

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- MongoDB Atlas
- Postman
- Git & GitHub

## Project Structure

```text
Student-Management-System/
│
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal to use the application.

## Database Operations

The application performs the following operations:

1. **Create:** Add a new student record.
2. **Read:** Display all student records.
3. **Update:** Update student information (if implemented).
4. **Delete:** Remove a student record.

## Expected Output

The Student Management System allows users to:

- Enter student details.
- Add students to the database.
- View all student records.
- Delete student records.
- Retrieve previously stored data even after restarting the server.

## Conclusion

Through Practical 10 and Practical 12, I learned how to connect MongoDB with an Express application using Mongoose and how to integrate a React frontend with a backend API.

I also learned how to perform database operations and build a simple full-stack Student Management System.

This practical helped me understand the working of a full-stack web application.

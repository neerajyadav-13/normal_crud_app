# Student Management CRUD App

A complete beginner-friendly MERN CRUD application for managing students.

## Tech Stack

- Frontend: React.js, React hooks, Axios, Vite
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Database: MongoDB connection string from `backend/.env`
- Environment variables: dotenv

## Project Structure

```text
backend/
  server.js
  package.json
  .env
  .env.example
  config/
    db.js
  controllers/
    studentController.js
  models/
    Student.js
  routes/
    studentRoutes.js

frontend/
  index.html
  package.json
  vite.config.js
  src/
    api.js
    App.jsx
    main.jsx
    styles.css
    components/
      Message.jsx
      StudentForm.jsx
      StudentTable.jsx
```

## Required Packages

Backend packages:

```bash
npm install express mongoose cors dotenv
npm install --save-dev nodemon
```

Frontend packages:

```bash
npm install react react-dom axios vite @vitejs/plugin-react
```

## Backend Setup

Open a terminal in the backend folder:

```bash
cd backend
npm install
```

Create or update `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
DB_NAME=student_management
```

Start the backend:

```bash
npm run dev
```

The API runs on the port configured in `PORT`.

## Frontend Setup

Open another terminal in the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

The React app runs at the URL printed by Vite in the terminal.

## MongoDB Connection Instructions

1. Keep your MongoDB connection string only in `backend/.env`.
2. Make sure the database user has read and write access.
3. Make sure your current IP address is allowed in the MongoDB network access settings.
4. Use this format:

```text
mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
```

5. If the URL does not include a database name, the backend uses `DB_NAME`.

No API keys and no paid services are required.

If you use an SRV connection string, keep it only in `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/
DB_NAME=student_management
```

Special characters in the username or password should normally be URL encoded. The backend also prepares the URI before connecting so credentials with special characters are handled more safely.

## REST API Routes

| Method | Route | Description |
| --- | --- | --- |
| POST | `/students` | Add a new student |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get one student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Student Fields

- Name
- Email
- Roll Number
- Course
- Year

## How CRUD Flow Works

Create:
The user fills out the student form and submits it. React sends a `POST /students` request with Axios. Express receives the data, Mongoose validates it, and MongoDB stores the new student.

Read:
When the React app loads, it sends `GET /students`. The backend returns all students from MongoDB, and React displays them in the table.

Update:
When the user clicks Edit, the selected student is loaded into the form. Submitting the form sends `PUT /students/:id`, and the updated student replaces the old row in the UI.

Delete:
When the user clicks Delete, React sends `DELETE /students/:id`. The backend removes the student from MongoDB, and React removes that student from the table.

## Run the Full Project

Terminal 1:

```bash
cd backend
npm install
npm run dev
```

Terminal 2:

```bash
cd frontend
npm install
npm run dev
```

Then open the frontend URL printed by Vite.

## Environment Variable Example

Use this in `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
DB_NAME=student_management
```

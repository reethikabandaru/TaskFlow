# TaskFlow – Task Management Application

TaskFlow is a full-stack task management application that helps users create, manage, search, and track their daily tasks.

## Features
- Create new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Search tasks by title
- Filter tasks by status
- Dashboard with task statistics
- Set task priority and status

## Technology Stack
- Frontend: React.js, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas

## Project Structure
- frontend – React application
- backend – Express API and MongoDB connection

## Run the Project

### Backend
Open a terminal:

    cd backend
    npm install
    npm start

### Frontend
Open another terminal:

    cd frontend
    npm install
    npm run dev

## API Endpoints
- GET /api/tasks – Get all tasks
- POST /api/tasks – Create a task
- PUT /api/tasks/:id – Update a task
- DELETE /api/tasks/:id – Delete a task

## Testing
The following features were manually tested:
- Task creation
- Task editing
- Task deletion
- Task search
- Status filtering

## Screenshot
The TaskFlow dashboard screenshot is saved separately in the Downloads folder.

## Security
Database credentials are stored in the backend environment file. Do not upload `.env` files or secrets to GitHub.
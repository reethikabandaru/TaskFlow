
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
- Responsive user interface

## Technology Stack

- Frontend: React 19, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Database Driver: MongoDB Node.js Driver
- Development Tools: Visual Studio Code, CodeZero, Git, GitHub

## Project Structure

```text
TaskFlow/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── server.js
│   ├── taskRoutes.js
│   └── package.json
├── .gitignore
└── README.md
```

## Application Architecture

TaskFlow follows a client-server architecture.

1. The React frontend displays the user interface and manages application state.
2. The frontend communicates with the Express backend using REST API requests.
3. The backend processes requests and performs database operations.
4. MongoDB Atlas stores the task information.
5. The backend sends JSON responses to the frontend, and React updates the interface.

## Run the Project

### Prerequisites

- Node.js and npm
- MongoDB Atlas account and connection URI

### 1. Backend Setup

Open a terminal:

```bash
cd backend
npm install
npm start
```

The backend runs on:

```text
http://localhost:5000
```

Configure the MongoDB connection using the backend `.env` file. Never share or upload database credentials.

### 2. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Testing

The following application features were manually tested:

- Creating a task
- Editing an existing task
- Deleting a task
- Searching for tasks
- Filtering tasks by status

The main CRUD and frontend workflows were verified through the running application.

## AI-Assisted Development Using CodeZero

I used CodeZero with OpenRouter to review my TaskFlow project and understand areas for improvement. I also independently tested the main application workflows.

### CodeZero Activities

**1. Full-Stack Project Review**

- Reviewed the overall project architecture.
- Examined frontend-backend API communication.
- Reviewed validation and error handling.
- Received recommendations for additional testing.
- Independently ran the application and tested its main features.

**2. Backend Review**

- Reviewed MongoDB Atlas connection and database handling.
- Examined GET, POST, PUT, and DELETE API routes.
- Reviewed input validation, invalid IDs, and error handling.
- Identified security and scalability improvements.
- Independently tested CRUD operations and checked that `.env` is excluded from Git.

**3. Frontend Review**

- Reviewed React state management and API calls.
- Examined task creation, editing, and deletion.
- Reviewed search, status filters, form validation, and error handling.
- Received recommendations for improving loading states and API configuration.
- Independently tested task creation, editing, deletion, search, and status filtering.

### What I Learned

CodeZero helped me understand the project structure, identify possible improvements, and plan additional tests. I reviewed its recommendations and independently verified the main application workflows.

## Security

- Database credentials are stored in the backend `.env` file.
- Environment files and secrets are excluded using `.gitignore`.
- Never upload database credentials or private information to GitHub.

## Future Improvements
- Add automated frontend and backend tests.
- Implement stronger backend validation.
- Add pagination for larger task lists.
- Improve API security and authentication.
- Configure environment-based API URLs.

## Application Screenshot

![TaskFlow Dashboard](Taskflow%20project%20picture.png)

## Known Limitations

- Automated frontend and backend tests have not yet been implemented.
- User authentication is not currently included.
- The application currently runs locally and does not have a hosted live demo.
- Additional backend validation and security improvements are planned.

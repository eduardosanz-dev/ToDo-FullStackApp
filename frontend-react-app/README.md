# ToDo Frontend Application

This is the frontend for the ToDo Full Stack Application, built with **React**. It provides a responsive user interface for authentication and task management.

## Features

- User login with JWT-based authentication
- Create, read, update, and delete tasks
- Responsive design for desktop and mobile
- Protected routes for authenticated users
- REST API integration with Axios
- Client-side validation and error handling

## Technologies Used

- React
- Axios
- React Router
- useState Hook
- CSS / Responsive UI

## Prerequisites

Before running the application, make sure you have installed:

- Node.js 16 or higher
- npm 8 or higher

## Getting Started

### 1. Navigate to the frontend folder

```bash
cd frontend-react-app


2. Install dependencies
npm install


3. Start the React application
npm start

The application will start on:
http://localhost:3000


Default Credentials

Use the following credentials to log in:

Username: Raul
Password: git808
Authentication

The frontend authenticates users through the backend JWT authentication API.

Authentication Endpoint
POST http://localhost:5000/authenticate
Request Body
{
  "username": "Raul",
  "password": "git808"
}
Response Example
{
"token": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJpbjI4bWludXRlcyIsImV4cCI6MTU2MjIzNDM1OSwiaWF0IjoxNTYxNjI5NTU5fQ.yvkFtYAp8yGClDo7D5wtXyPSnUPtxu8A7A9YCl9FJdjR0di_yAaPcSTR6liN5bIu1SnOJuSZp94pYSYzU_BNEw"
}

After successful authentication, the token should be included in the Authorization header for all protected API requests:

Use the token in the headers for all subsequent requests.

Authorization : Bearer ${token}

Example

Authorization : Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJpbjI4bWludXRlcyIsImV4cCI6MTU2MjIzNDM1OSwiaWF0IjoxNTYxNjI5NTU5fQ.yvkFtYAp8yGClDo7D5wtXyPSnUPtxu8A7A9YCl9FJdjR0di_yAaPcSTR6liN5bIu1SnOJuSZp94pYSYzU_BNEw
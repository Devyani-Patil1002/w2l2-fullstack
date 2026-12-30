# Full Stack Application using Docker Compose

## Project Overview
A full-stack Task Manager application built using React, Node.js, MongoDB, and Redis. The application uses Docker Compose to run multiple services together.

## Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB
- Redis
- Docker
- Docker Compose

## Project Features
- Add new tasks.
- Display tasks from MongoDB.
- Redis caching for task data.
- Multi-container architecture using Docker Compose.
- Persistent MongoDB storage using Docker volumes.
- Custom bridge network for communication between services.
- Environment variables managed using `.env`.

## Services
- Frontend – React
- Backend – Node.js and Express
- Database – MongoDB
- Cache – Redis

## How to Run

1. Clone the repository.
2. Create `.env` using `.env.example` and configure the required values.
3. Run the application:

```bash
docker compose up -d --build
```

4. Open the application:

Frontend: http://localhost:5173

Backend Health: http://localhost:5000/api/health

## Stop the Application

```bash
docker compose down
```

## Author
Devyani Patil

Linux & DevOps Learner

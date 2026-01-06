# Server (Node.js/Express)

This folder contains the backend REST API for remote media control.

## Key Features
- REST API endpoints: /play, /pause, /skip, /queue
- Command queue (in-memory or MongoDB)
- Pushes commands to mobile app (polling or websockets)

## Setup
1. Install dependencies: `npm install`
2. Start server: `npm start`

## Folders
- `/routes` - API route handlers
- `/controllers` - Business logic
- `/models` - MongoDB models (optional)
- `/utils` - Utility functions

## Dependencies
- express
- mongoose (optional)

Configure MongoDB connection in `.env` if using persistent storage.
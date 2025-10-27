# User & Community Dashboard API

## How to Run
```bash
npm install
npm start
```
Server runs at: **http://localhost:4000**

## Run Tests
```bash
npm test
```

## Endpoints
- **GET /** → `{ "message": "Server is running successfully" }`
- **GET /users** → returns all users
- **POST /users** → adds a user `{ "name": "John", "role": "Member" }`
- **GET /communities/:id** → returns community with members

## Time Taken
50 minutes

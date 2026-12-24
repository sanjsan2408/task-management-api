# Task Management API

A simple REST API built with Node.js, Express, and SQLite to manage items.

## How to Run

1. Install dependencies:
   npm install

2. Start the server:
   npm start

3. Server runs at http://localhost:3000

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| POST | /items | Create a new item |
| GET | /items | Get all items |
| GET | /items/:id | Get item by id |
| PUT | /items/:id | Update item by id |
| DELETE | /items/:id | Delete item by id |

### POST /items
Request body:
{
  "name": "Laptop",
  "description": "Dell laptop"
}

Response: 201 Created
{
  "id": 1,
  "name": "Laptop",
  "description": "Dell laptop"
}

### GET /items
Response: 200 OK - Returns list of all items.

### GET /items/1
Response: 200 OK - Returns single item.

### PUT /items/1
Request body:
{
  "name": "Laptop Updated",
  "description": "Updated description"
}

### DELETE /items/4
Response: 200 OK
{
  "message": "Item deleted successfully"
}

## Technologies Used
- Node.js
- Express.js
- SQLite`
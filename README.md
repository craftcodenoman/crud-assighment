npm init -y
npm install express axios dotenv
npm i nodemon express
npm install --save-dev nodemon

"start": "nodemon index.js"

Node.js - JavaScript runtime
Express.js - Web framework
Axios - HTTP client for API calls
dotenv - Environment variable management
nodemon - Development server





# CRUD API with JSONPlaceholder

A Node.js Express app for CRUD operations using JSONPlaceholder API.

## Features

- GET /get-posts - Fetch all posts
- POST /create-post - Create new post

- PUT /update-post/:id - Update post by ID
- DELETE /delete-post/:id - Delete post by ID
- Async/await with proper error handling

## Tech Stack

- Node.js + Express
- Axios for HTTP requests
- dotenv for configuration

## Setup

npm install
npm start

Server runs on http://localhost:8000

## API Usage

- **GET** /get-posts
- **POST** /create-post (JSON body: {title, body, userId})
- **PUT** /update-post/:id (JSON body: updates)
- **DELETE** /delete-post/:id

## Testing

Use Postman or any HTTP client to test endpoints above.

## Project Structure

- index.js - Main server
- crud.js - Route handlers
- helper.js - Error handling utilities

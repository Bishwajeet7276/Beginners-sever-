# Beginner Server - Server-Side Rendering with Express & EJS

A beginner-friendly project demonstrating server-side rendering and form submissions using Node.js, Express.js, and EJS template engine.

## Features

- **Express.js Server**: Lightweight and fast web framework
- **EJS Templating**: Dynamic HTML rendering on the server
- **Form Submission**: Handle POST requests and process user input
- **Input Validation**: Server-side validation with error handling
- **Responsive Design**: Clean and professional UI

## Project Structure

```
BeginnerServer/
├── server.js          # Main Express server
├── package.json       # Project dependencies
├── views/             # EJS template files
│   ├── index.ejs     # Main examination form
│   └── 404.ejs       # Error page
└── README.md          # This file
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/BeginnerServer.git
cd BeginnerServer
```

2. Install dependencies:
```bash
npm install
```

## Usage

Start the server:
```bash
npm start
```

Then open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

### GET /
Renders the home page with the examination form.

**Response**: HTML page with form

### POST /submit
Handles form submission with name and message.

**Request Body**:
```json
{
  "name": "User Name",
  "message": "User Message"
}
```

**Response**: Rendered page with success/error message and submitted data

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework (v4.18.2)
- **EJS** - Template engine (v3.1.9)
- **body-parser** - Middleware for parsing request bodies (v1.20.2)

## Learning Objectives

This project teaches:
- Basic server-side rendering concepts
- Handling HTTP GET and POST requests
- Form data processing and validation
- Template engine usage
- Middleware in Express.js
- Error handling

## License

MIT

## Author

Created for educational purposes

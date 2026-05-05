------Project Description

This project is a simple backend API built with Node.js and Express. It allows users to be stored and retrieved, focusing on basic routing, data handling, and validation.

------Endpoints
* GET /users (returns a list of all users)
* POST /users (Adds a new user).
--Each user contains:
  name
  role

------Data Storage
User data is stored in a simple in-memory array (no database).
This means all data will be lost when the server is restarted.

------Data Validation
The API includes basic validation to ensure:
* Name and role are provided
* Both fields are strings
* Empty values are not accepted
If validation fails, an error response is returned.

-------Tools Used
* Node.js
* Express.js

------How to Run the Project

* Install dependencies: npm install
* Start the server: node index.js
* Server runs on: http://localhost:4093
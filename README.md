# TheWayILearntServers

A hands-on collection of learning projects exploring different types of server implementations—from basic web servers to advanced API servers. Each folder includes working code and insights that explain how and why things work.

---

## Table of Contents

- [About](#about)  
- [Projects](#projects)  
- [Getting Started](#getting-started)  
- [Structure](#structure)  
- [Learning Highlights](#learning-highlights)  
- [Contributing](#contributing)  

---

## About

This repository is a developer's learning portfolio where I documented various server implementations as I learned how servers function, how to build them, and how to troubleshoot them. It includes both fundamental and more advanced examples to help anyone understand server-side principles in practice.

---

## Projects

Here’s a breakdown of the learning modules contained in this repo:

- **WebServerBasics** – *(Simple HTTP server with static file serving, request handling basics)*  
- **WebServerAdvanced** – *(More complex example with routing logic, middleware, templating, or framework integration)*  
- **ApiServerBasics** – *(Basic API server for handling JSON requests, CRUD operations)*  
- **ApiServerAdvanced** – *(Enhanced API server using modular routes, data persistence, validation, or authentication)*  

Explore each folder to see how server code evolves with increasing complexity and real-world features.

---

## Getting Started

To run one of the servers locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/AnirudhGirish/TheWayILearntServers.git
   cd TheWayILearntServers

   ```
2. Navigate to any project folder:
    ```bash
    cd ApiServerAdvanced
    ```
3. Install dependencies and start:
   ```bash 
    npm install
    npm start
    ```
4. Access the server:
* For web server projects, open your browser at http://localhost:3000
* For API server projects, use a tool like Postman or curl to interact with endpoints (e.g., GET http://localhost:3000/api/...)

---

## Structure
TheWayILearntServers/

├── WebServerBasics/

├── WebServerAdvanced/

├── ApiServerBasics/

├── ApiServerAdvanced/

└── README.md

Each folder corresponds to a learning project. Each learning project stands alone with its own logic, structure, and comments. You may also find READMEs in each folder to guide you through setup and understanding the code.

---
## Learning Highlights

Here are some of the core server-side topics I covered:

* HTTP fundamentals — Understanding requests, responses, headers, and status codes
* File serving & routing — Handling static files and defining route logic
* JSON APIs & CRUD operations — Building endpoints to create, read, update, and delete data
* Data triggering & persistence — Integrating lightweight storage or in-memory data solutions
* Middleware & modularization — Organizing server logic into reusable components
* Validation & error handling — Ensuring robust, production-like responses
* Authentication basics (if included) — Simple token-based or session-based access control

---

## Contributing

Your feedback is welcome! Feel free to:
* Open issues to ask questions or suggest improvements
* Submit pull requests to enhance features or documentation
* Share your own examples or learning notes—any contribution that helps clarify how these servers work is appreciated!

---
## Support

For support, email anirudhgirish08@gmail.com.
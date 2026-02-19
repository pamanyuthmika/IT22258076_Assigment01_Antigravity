# Secure Authentication System - Project Documentation

## 1. Project Overview
This project is a robust, full-stack authentication system designed to demonstrate secure user registration and login flows. It features a RESTful API backend built with Node.js/Express and a responsive, modern frontend built with vanilla HTML, CSS, and JavaScript.

**Key Features:**
-   **User Registration**: Secure account creation with input validation.
-   **Secure Login**: Authentication using JSON Web Tokens (JWT).
-   **Password Security**: Industry-standard checking using `bcrypt` (hashing).
-   **Session Management**: Stateless authentication via JWT.
-   **Responsive UI**: Modern interface with dynamic tab switching and feedback messages.
-   **Robust Error Handling**: Clear error messages for users and detailed logging for developers.

## 2. Technology Stack

### Backend
-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Security**: `bcrypt` (password hashing), `jsonwebtoken` (JWT generation/signing)
-   **Utilities**: `cors` (Cross-Origin Resource Sharing), `dotenv` (Environment variables)

### Frontend
-   **Structure**: Semantic HTML5
-   **Styling**: Custom CSS3 (Flexbox, CSS Variables, Responsive Design)
-   **Logic**: Vanilla JavaScript (ES6+, Fetch API)

## 3. Project Structure
```
auth-system/
├── backend/
│   ├── .env                # Environment variables (Port, Secrets)
│   ├── server.js           # Main application entry point & API logic
│   ├── package.json        # Backend dependencies and scripts
│   └── verify_fixes.js     # utility for verifying system integrity
├── frontend/
│   ├── index.html          # Main user interface
│   ├── style.css           # Styling and layout
│   └── script.js           # Frontend logic and API integration
├── debug_log.md            # Log of recent debugging and fixes
└── AIdocumentation.md      # This documentation file
```

## 4. Setup & Installation

### Prerequisites
-   Node.js installed (v14+ recommended)
-   npm (Node Package Manager)

### Steps
1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment:**
    Ensure the `.env` file exists in the `backend` folder with the following content:
    ```ini
    PORT=5000
    JWT_SECRET=your_super_secret_key_change_in_production
    JWT_EXPIRES_IN=24h
    ```

4.  **Start the Server:**
    ```bash
    npm start
    ```
    The server will start on `http://localhost:5000`.

5.  **Launch Frontend:**
    Open `d:\Y4S1\MTIT\auth-system\frontend\index.html` in your web browser.

## 5. API Documentation

### Base URL
`http://localhost:5000`

### Endpoints

#### 1. System Status
-   **GET** `/`
-   **Description**: Returns API version and stats.
-   **Response**: `200 OK`

#### 2. Register User
-   **POST** `/register`
-   **Body**:
    ```json
    {
      "username": "user123",
      "password": "securePassword"
    }
    ```
-   **Behavior**: Trims whitespace, validates input (len > 3), checks duplicates, hashes password.
-   **Response**: `201 Created`

#### 3. Login User
-   **POST** `/login`
-   **Body**:
    ```json
    {
      "username": "user123",
      "password": "securePassword"
    }
    ```
-   **Behavior**: Trims whitespace, validates credentials, issues JWT.
-   **Response**: `200 OK` (includes `token` and `user` info)

## 6. Recent Improvements & Fixes
The system has recently undergone a debugging and optimization phase to ensure reliability:

1.  **Input Sanitation**: Both Login and Register endpoints now strict-trim all inputs. This prevents issues where users accidentally register/login with trailing spaces (e.g., `"user "` vs `"user"`).
2.  **Port Standardization**: The entire system (Backend, Frontend, Environment) has been aligned to use **Port 5000** to avoid connection refused errors.
3.  **Startup Safety**: The server now performs a self-check on startup to ensure `JWT_SECRET` is present, preventing runtime crashes.
4.  **Unique ID Generation**: Switched from simple array indexing to Timestamp-based IDs (`Date.now()`) to improve data integrity in the in-memory store.

## 7. Future Roadmap (Recommended)
-   **Database Integration**: Replace in-memory array with MongoDB or PostgreSQL for persistent storage.
-   **Token Refresh**: Implement refresh tokens for long-term sessions.
-   **Frontend Build Tool**: Migrate to Vite/React if the application grows in complexity.

# 🔐 Secure Authentication System

A modern, secure authentication system with JWT-based authentication, built with Node.js/Express backend and vanilla JavaScript frontend.

## 📋 Features

### Backend
- ✅ JWT (JSON Web Token) authentication
- ✅ Password hashing with bcrypt
- ✅ Input validation (empty fields, format checking)
- ✅ Proper error handling with HTTP status codes
- ✅ Environment variables for configuration
- ✅ In-memory user storage
- ✅ CORS enabled for frontend communication
- ✅ Clean, production-style code with comments

### Frontend
- ✅ Modern, responsive UI design
- ✅ Login and Registration forms
- ✅ Tab-based navigation
- ✅ Success/Error message display
- ✅ JWT token display after login
- ✅ Copy token to clipboard functionality
- ✅ Proper error handling
- ✅ Smooth animations and transitions

## 🗂️ Project Structure

```
auth-system/
├── backend/
│   ├── server.js          # Main Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
└── frontend/
    ├── index.html        # HTML structure
    ├── style.css         # Styling
    └── script.js         # Frontend logic
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Backend Dependencies

```bash
# Navigate to backend directory
cd auth-system/backend

# Install dependencies
npm install
```

### Step 2: Configure Environment Variables

The `.env` file is already created with default values. For production, change the `JWT_SECRET` to a strong random string:

```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRES_IN=24h
```

### Step 3: Start the Backend Server

```bash
# From the backend directory
npm start

# Or for development with auto-reload (requires nodemon)
npm run dev
```

You should see:
```
🚀 Server is running on http://localhost:5000
📝 Registered users: 0
```

### Step 4: Open the Frontend

Simply open the `frontend/index.html` file in your web browser:

**Option 1: Direct File Open**
- Navigate to `auth-system/frontend/`
- Double-click `index.html`

**Option 2: Using a Local Server (Recommended)**
```bash
# If you have Python installed
cd auth-system/frontend
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

**Option 3: Using VS Code Live Server**
- Install "Live Server" extension in VS Code
- Right-click on `index.html`
- Select "Open with Live Server"

## 📖 Usage Guide

### Registering a New User

1. Click on the **Register** tab
2. Enter a username (3-20 characters, letters, numbers, and underscores only)
3. Enter a password (minimum 6 characters)
4. Click **Register**
5. On success, you'll be automatically redirected to the login tab

### Logging In

1. Click on the **Login** tab
2. Enter your username and password
3. Click **Login**
4. On success, you'll see:
   - Your user information (username and ID)
   - Your JWT token (can be copied to clipboard)
   - A logout button

### Using the JWT Token

After logging in, you can copy the JWT token and use it for authenticated API requests:

```javascript
// Example: Making an authenticated request
fetch('http://localhost:5000/protected-route', {
    headers: {
        'Authorization': `Bearer YOUR_JWT_TOKEN_HERE`
    }
})
```

## 🔌 API Endpoints

### POST `/register`

Register a new user.

**Request Body:**
```json
{
    "username": "john_doe",
    "password": "mypassword123"
}
```

**Success Response (201):**
```json
{
    "success": true,
    "message": "User registered successfully",
    "user": {
        "id": 1,
        "username": "john_doe",
        "createdAt": "2026-02-17T17:48:36.000Z"
    }
}
```

**Error Responses:**
- `400` - Invalid input (empty fields, invalid format)
- `409` - Username already exists
- `500` - Server error

### POST `/login`

Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
    "username": "john_doe",
    "password": "mypassword123"
}
```

**Success Response (200):**
```json
{
    "success": true,
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
        "id": 1,
        "username": "john_doe"
    }
}
```

**Error Responses:**
- `400` - Invalid input
- `401` - Invalid username or password
- `500` - Server error

## 🔒 Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt with 10 salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Input Validation**: 
   - Empty field checking
   - Username format validation (3-20 chars, alphanumeric + underscore)
   - Password length validation (minimum 6 characters)
4. **Duplicate Prevention**: Usernames must be unique
5. **Error Handling**: Proper try-catch blocks and HTTP status codes
6. **Environment Variables**: Sensitive data stored in .env file

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT generation and verification
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with animations
- **Vanilla JavaScript** - Logic and API communication
- **Fetch API** - HTTP requests

## 📝 Notes

- This system uses **in-memory storage** (array) for users. Data will be lost when the server restarts.
- For production use, replace in-memory storage with a database (MongoDB, PostgreSQL, etc.)
- The JWT secret should be changed to a strong random string in production
- Consider adding rate limiting, email verification, and password reset features for production

## 🐛 Troubleshooting

**Issue: "Unable to connect to server"**
- Make sure the backend server is running on port 5000
- Check if the `API_URL` in `frontend/script.js` matches your backend URL

**Issue: CORS errors**
- The backend has CORS enabled by default
- If issues persist, check your browser console for specific errors

**Issue: "Username already exists"**
- Each username must be unique
- Try a different username or restart the server to clear the in-memory storage

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a demonstration of secure authentication practices.

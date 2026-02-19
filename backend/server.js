// Import required dependencies
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables from .env file
dotenv.config();

// Initialize Express application
const app = express();

// Middleware Configuration
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// In-memory user storage (array) - In production, use a database
const users = [];

// Configuration constants
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

const SALT_ROUNDS = 10; // Number of bcrypt salt rounds for password hashing

// Validate critical environment variables
if (!JWT_SECRET) {
    console.error('FATAL ERROR: JWT_SECRET is not defined in environment variables.');
    process.exit(1);
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Validates user input for registration and login
 * @param {string} username - Username to validate
 * @param {string} password - Password to validate
 * @returns {object} - Object with isValid boolean and error message if invalid
 */
const validateInput = (username, password) => {
    // Check if fields are empty
    if (!username || !password) {
        return {
            isValid: false,
            message: 'Username and password are required'
        };
    }

    // Trim whitespace
    username = username.trim();
    password = password.trim();

    // Check if fields are empty after trimming
    if (username.length === 0 || password.length === 0) {
        return {
            isValid: false,
            message: 'Username and password cannot be empty'
        };
    }

    // Validate username format (alphanumeric, 3-20 characters)
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    if (!usernameRegex.test(username)) {
        return {
            isValid: false,
            message: 'Username must be 3-20 characters and contain only letters, numbers, and underscores'
        };
    }

    // Validate password length (minimum 6 characters)
    if (password.length < 6) {
        return {
            isValid: false,
            message: 'Password must be at least 6 characters long'
        };
    }

    return { isValid: true };
};

/**
 * Checks if a username already exists in the users array
 * @param {string} username - Username to check
 * @returns {boolean} - True if user exists, false otherwise
 */
const userExists = (username) => {
    return users.some(user => user.username === username);
};

/**
 * Finds a user by username
 * @param {string} username - Username to find
 * @returns {object|undefined} - User object if found, undefined otherwise
 */
const findUser = (username) => {
    return users.find(user => user.username === username);
};

// ============================================
// API ENDPOINTS
// ============================================

/**
 * GET /
 * Root endpoint - API information
 */
app.get('/', (req, res) => {
    res.json({
        message: 'Authentication API Server',
        version: '1.0.0',
        endpoints: {
            register: {
                method: 'POST',
                path: '/register',
                description: 'Register a new user',
                body: { username: 'string', password: 'string' }
            },
            login: {
                method: 'POST',
                path: '/login',
                description: 'Login and receive JWT token',
                body: { username: 'string', password: 'string' }
            }
        },
        frontend: 'Open frontend/index.html in your browser to use the UI',
        registeredUsers: users.length
    });
});

/**
 * POST /register
 * Register a new user
 * Request body: { username, password }
 */
app.post('/register', async (req, res) => {
    try {
        let { username, password } = req.body;

        // Validation - Trim inputs first for consistency
        if (username) username = username.trim();
        if (password) password = password.trim();

        // Validate input
        const validation = validateInput(username, password);
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: validation.message
            });
        }

        // Check if username already exists
        if (userExists(username)) {
            return res.status(409).json({
                success: false,
                message: 'Username already exists'
            });
        }

        // Hash the password using bcrypt
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        // Create new user object
        const newUser = {
            id: Date.now().toString(), // Improved ID generation using timestamp
            username: username, // Already trimmed above
            password: hashedPassword,
            createdAt: new Date().toISOString()
        };

        // Add user to in-memory storage
        users.push(newUser);

        // Return success response (don't send password back)
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: newUser.id,
                username: newUser.username,
                createdAt: newUser.createdAt
            }
        });

    } catch (error) {
        // Log error for debugging (in production, use proper logging)
        console.error('Registration error:', error);

        // Return generic error message to client
        res.status(500).json({
            success: false,
            message: 'An error occurred during registration'
        });
    }
});

/**
 * POST /login
 * Authenticate user and return JWT token
 * Request body: { username, password }
 */
app.post('/login', async (req, res) => {
    try {
        let { username, password } = req.body;

        // Trim inputs to match registration behavior
        if (username) username = username.trim();
        if (password) password = password.trim();

        // Validate input
        const validation = validateInput(username, password);
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: validation.message
            });
        }

        // Find user by username
        const user = findUser(username); // Already trimmed above
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }

        // Compare provided password with hashed password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            JWT_SECRET,
            {
                expiresIn: JWT_EXPIRES_IN
            }
        );

        // Return success response with token
        res.status(200).json({
            success: true,
            message: 'Login successful',
            token: token,
            user: {
                id: user.id,
                username: user.username
            }
        });

    } catch (error) {
        // Log error for debugging
        console.error('Login error:', error);

        // Return generic error message to client
        res.status(500).json({
            success: false,
            message: 'An error occurred during login'
        });
    }
});

// ============================================
// SERVER STARTUP
// ============================================

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`⏰ Started at: ${new Date().toLocaleString()}`);
    console.log(`📝 Registered users: ${users.length}`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    process.exit(0);
});

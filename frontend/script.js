// ============================================
// CONFIGURATION
// ============================================

// Backend API URL - Change this if your backend runs on a different port
const API_URL = 'http://localhost:5000';

// ============================================
// TAB SWITCHING FUNCTIONALITY
// ============================================

/**
 * Switches between login and register tabs
 * @param {string} tabName - Name of the tab to show ('login' or 'register')
 */
function showTab(tabName) {
    // Get all tab buttons and content areas
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // Remove active class from all tabs
    tabButtons.forEach(button => button.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    // Add active class to selected tab
    const selectedButton = event.target;
    selectedButton.classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');

    // Clear any existing messages when switching tabs
    clearMessages();
}

// ============================================
// MESSAGE DISPLAY FUNCTIONS
// ============================================

/**
 * Displays a message to the user
 * @param {string} message - Message text to display
 * @param {string} type - Message type ('success' or 'error')
 */
function showMessage(message, type) {
    const messageContainer = document.getElementById('message-container');

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Clear previous messages and add new one
    messageContainer.innerHTML = '';
    messageContainer.appendChild(messageDiv);

    // Auto-hide message after 5 seconds
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

/**
 * Clears all displayed messages
 */
function clearMessages() {
    const messageContainer = document.getElementById('message-container');
    messageContainer.innerHTML = '';
}

// ============================================
// TOKEN DISPLAY FUNCTIONS
// ============================================

/**
 * Displays the JWT token and user information after successful login
 * @param {string} token - JWT token
 * @param {object} user - User object with id and username
 */
function showToken(token, user) {
    // Hide auth forms
    document.getElementById('login-tab').style.display = 'none';
    document.getElementById('register-tab').style.display = 'none';
    document.querySelector('.tabs').style.display = 'none';

    // Show token container
    const tokenContainer = document.getElementById('token-container');
    tokenContainer.style.display = 'block';

    // Populate user information
    document.getElementById('user-username').textContent = user.username;
    document.getElementById('user-id').textContent = user.id;
    document.getElementById('jwt-token').value = token;
}

/**
 * Copies the JWT token to clipboard
 */
function copyToken() {
    const tokenTextarea = document.getElementById('jwt-token');
    tokenTextarea.select();
    document.execCommand('copy');
    showMessage('Token copied to clipboard!', 'success');
}

/**
 * Logs out the user and resets the UI
 */
function logout() {
    // Hide token container
    document.getElementById('token-container').style.display = 'none';

    // Show auth forms
    document.getElementById('login-tab').style.display = 'block';
    document.getElementById('register-tab').style.display = 'block';
    document.querySelector('.tabs').style.display = 'flex';

    // Reset forms
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();

    // Clear messages
    clearMessages();

    // Show success message
    showMessage('Logged out successfully', 'success');
}

// ============================================
// API COMMUNICATION FUNCTIONS
// ============================================

/**
 * Handles user registration
 * @param {object} formData - Form data with username and password
 */
async function handleRegister(formData) {
    try {
        // Show loading state (optional - you can add a spinner here)
        const submitButton = document.querySelector('#register-form button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Registering...';
        submitButton.disabled = true;

        // Make API request to register endpoint
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        // Parse JSON response
        const data = await response.json();

        // Reset button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;

        // Handle response
        if (data.success) {
            showMessage(data.message + ' - You can now login!', 'success');
            // Clear form
            document.getElementById('register-form').reset();
            // Switch to login tab after 1.5 seconds
            setTimeout(() => {
                document.querySelector('.tab-button').click();
            }, 1500);
        } else {
            showMessage(data.message, 'error');
        }

    } catch (error) {
        // Handle network or other errors
        console.error('Registration error:', error);
        showMessage('Unable to connect to server. Please try again.', 'error');

        // Reset button state
        const submitButton = document.querySelector('#register-form button[type="submit"]');
        submitButton.textContent = 'Register';
        submitButton.disabled = false;
    }
}

/**
 * Handles user login
 * @param {object} formData - Form data with username and password
 */
async function handleLogin(formData) {
    try {
        // Show loading state
        const submitButton = document.querySelector('#login-form button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Logging in...';
        submitButton.disabled = true;

        // Make API request to login endpoint
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        // Parse JSON response
        const data = await response.json();

        // Reset button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;

        // Handle response
        if (data.success) {
            showMessage(data.message, 'success');
            // Display token and user info
            setTimeout(() => {
                showToken(data.token, data.user);
            }, 1000);
        } else {
            showMessage(data.message, 'error');
        }

    } catch (error) {
        // Handle network or other errors
        console.error('Login error:', error);
        showMessage('Unable to connect to server. Please try again.', 'error');

        // Reset button state
        const submitButton = document.querySelector('#login-form button[type="submit"]');
        submitButton.textContent = 'Login';
        submitButton.disabled = false;
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    console.log('✅ Frontend Application Initialized');

    // Register form submission handler
    document.getElementById('register-form').addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent default form submission

        // Get form data
        const formData = {
            username: document.getElementById('register-username').value,
            password: document.getElementById('register-password').value
        };

        // Clear previous messages
        clearMessages();

        // Call register handler
        handleRegister(formData);
    });

    // Login form submission handler
    document.getElementById('login-form').addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent default form submission

        // Get form data
        const formData = {
            username: document.getElementById('login-username').value,
            password: document.getElementById('login-password').value
        };

        // Clear previous messages
        clearMessages();

        // Call login handler
        handleLogin(formData);
    });
});

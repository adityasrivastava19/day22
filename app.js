const API_URL = 'http://localhost:3000';

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function showSignin() {
    showPage('signin-page');
    clearMessages();
}

function showLogin() {
    showPage('login-page');
    clearMessages();
}

function showDashboard() {
    showPage('dashboard-page');
}

function clearMessages() {
    document.querySelectorAll('.message').forEach(msg => {
        msg.className = 'message';
        msg.textContent = '';
    });
}

// Message Display
function showMessage(elementId, message, type) {
    const messageEl = document.getElementById(elementId);
    messageEl.textContent = message;
    messageEl.className = `message ${type}`;
}

// Check Authentication on Load
window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (token) {
        verifyToken(token);
    } else {
        showPage('signin-page');
    }
});

// Sign In Handler
document.getElementById('signin-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('signin-username').value.trim();
    const password = document.getElementById('signin-password').value;

    if (!username || !password) {
        showMessage('signin-message', 'Please fill in all fields', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/signin`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('signin-message', 'Account created successfully! Redirecting to login...', 'success');
            setTimeout(() => {
                showLogin();
                document.getElementById('login-username').value = username;
                document.getElementById('signin-form').reset();
            }, 1500);
        } else {
            showMessage('signin-message', data.message || 'Sign up failed', 'error');
        }
    } catch (error) {
        showMessage('signin-message', 'Network error. Please check if server is running.', 'error');
        console.error('Error:', error);
    }
});

// Login Handler
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    if (!username || !password) {
        showMessage('login-message', 'Please fill in all fields', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok && data.token) {
            localStorage.setItem('token', data.token);
            showMessage('login-message', 'Login successful! Redirecting...', 'success');
            setTimeout(() => {
                document.getElementById('login-form').reset();
                loadDashboard();
            }, 1000);
        } else {
            showMessage('login-message', data.message || 'Login failed', 'error');
        }
    } catch (error) {
        showMessage('login-message', 'Network error. Please check if server is running.', 'error');
        console.error('Error:', error);
    }
});

// Verify Token
async function verifyToken(token) {
    try {
        const response = await fetch(`${API_URL}/me`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            loadDashboard(data.username);
        } else {
            localStorage.removeItem('token');
            showPage('signin-page');
        }
    } catch (error) {
        localStorage.removeItem('token');
        showPage('signin-page');
        console.error('Error:', error);
    }
}

// Load Dashboard
async function loadDashboard(username = null) {
    const token = localStorage.getItem('token');
    
    if (!token) {
        showPage('signin-page');
        return;
    }

    try {
        if (!username) {
            const response = await fetch(`${API_URL}/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                username = data.username;
            } else {
                logout();
                return;
            }
        }

        // Update dashboard with user info
        document.getElementById('username-display').textContent = username;
        document.getElementById('username-info').textContent = username;
        document.getElementById('user-initial').textContent = username.charAt(0).toUpperCase();
        
        showDashboard();
    } catch (error) {
        console.error('Error:', error);
        logout();
    }
}

// Logout
function logout() {
    localStorage.removeItem('token');
    showPage('signin-page');
    
    // Clear forms
    document.getElementById('signin-form').reset();
    document.getElementById('login-form').reset();
    clearMessages();
}

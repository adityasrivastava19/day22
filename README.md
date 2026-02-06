# JWT Authentication System 🔐

A modern, full-stack JWT (JSON Web Token) authentication system built with Node.js, Express, and vanilla JavaScript. Features a beautiful glassmorphism UI with smooth animations and a complete authentication flow.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![Express](https://img.shields.io/badge/express-5.2.1-lightgrey.svg)

## ✨ Features

- 🔒 **Secure Authentication** - JWT-based token authentication
- 🎨 **Modern UI Design** - Glassmorphism with gradient backgrounds
- 📱 **Responsive** - Works on desktop, tablet, and mobile devices
- ⚡ **Fast & Lightweight** - Vanilla JavaScript, no frontend frameworks
- 🌊 **Smooth Animations** - Beautiful transitions and hover effects
- 🔐 **Protected Routes** - Token-based route protection
- 💾 **Persistent Sessions** - LocalStorage token management

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "c:\Users\adity\OneDrive\Desktop\ram\web\week 6\jwt"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   node server.js
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
jwt/
├── server.js          # Express backend with JWT auth
├── index.html         # Single-page application
├── styles.css         # Modern glassmorphism design
├── app.js            # Frontend authentication logic
├── package.json      # Project dependencies
└── README.md         # Project documentation
```

## 🎯 How to Use

### 1. Create an Account (Sign Up)

- Navigate to `http://localhost:3000`
- You'll see the **Sign Up** page
- Enter a username and password
- Click "Sign Up"
- You'll be automatically redirected to the login page

### 2. Log In

- Enter your username and password
- Click "Log In"
- Upon successful authentication, you'll receive a JWT token
- You'll be redirected to the dashboard

### 3. Dashboard

- View your personalized welcome message
- See your authentication status
- Click "Logout" to end your session

## 🔌 API Endpoints

### POST `/signin`
Create a new user account

**Request Body:**
```json
{
  "username": "testuser",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "message": "User created successfully"
}
```

### POST `/login`
Authenticate user and receive JWT token

**Request Body:**
```json
{
  "username": "testuser",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### GET `/me`
Get current user information (protected route)

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Response (Success):**
```json
{
  "username": "testuser"
}
```

## 🎨 Design Features

- **Color Scheme**: Purple to Blue gradient (#667eea → #764ba2)
- **Effects**: Glassmorphism, backdrop blur, smooth transitions
- **Typography**: Inter font family from Google Fonts
- **Animations**: Fade-in, pulse, gradient shifting

## 🛠️ Technologies Used

### Backend
- **Express.js** - Web framework
- **jsonwebtoken** - JWT implementation
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **Vanilla JavaScript** - No frameworks, pure JS

## 📝 Code Example

### Creating a User
```javascript
const response = await fetch('http://localhost:3000/signin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ 
    username: 'john', 
    password: 'secret123' 
  })
});
```

### Logging In
```javascript
const response = await fetch('http://localhost:3000/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ 
    username: 'john', 
    password: 'secret123' 
  })
});
const { token } = await response.json();
localStorage.setItem('token', token);
```

### Accessing Protected Route
```javascript
const token = localStorage.getItem('token');
const response = await fetch('http://localhost:3000/me', {
  headers: { 
    'Authorization': `Bearer ${token}` 
  }
});
```

## ⚠️ Security Notes

> **For Production Use:**
> 
> - Move JWT secret to environment variables
> - Hash passwords using bcrypt
> - Use a real database instead of in-memory storage
> - Add token expiration
> - Implement refresh tokens
> - Add rate limiting
> - Use HTTPS

## 🐛 Troubleshooting

### "Cannot GET /" Error
- Make sure the server is running (`node server.js`)
- Clear your browser cache (Ctrl + Shift + Delete)
- Hard refresh the page (Ctrl + Shift + R)

### Port Already in Use
```bash
# Windows
taskkill /F /IM node.exe

# Then restart
node server.js
```

### CORS Issues
- The server has CORS enabled by default
- Check that `app.use(cors())` is in server.js

## 📦 Dependencies

```json
{
  "express": "^5.2.1",
  "jsonwebtoken": "^9.0.3",
  "cors": "^2.8.6"
}
```

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment!

## 📄 License

ISC

## 👨‍💻 Author

Created as part of the 100 Days 100 Projects challenge - Week 6

---

**Happy Coding! 🚀**

For issues or questions, check the troubleshooting section above.

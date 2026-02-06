const express = require('express');
const app = express();
const cors = require('cors');
const jwt = require('jsonwebtoken');
const jwt_secret = 'adityaisthegreatest';
app.use(cors());
app.use(express.json());
const users = [];
app.post('/signin', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => username === u.username);
    if (user) {
        res.status(400).json({ message: 'User already exists' });
    }
    const newuser = { username, password };
    users.push(newuser);
    res.status(201).json({ message: 'User created successfully' });
})
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => username === u.username && password === u.password);
    if (!user) {
        res.status(400).json({ message: 'Invalid username or password' });
    }
    const token = jwt.sign({ username }, jwt_secret);
    res.json({ token });
})
app.get('/me', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: 'Authorization header missing' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, jwt_secret);
        res.json({ username: decoded.username });
    }
    catch (err) {
        res.status(401).json({ message: 'Invalid token' });
    }
})

// Serve static files (HTML, CSS, JS)
app.use(express.static(__dirname));

app.listen(3000, () => {
    console.log('🚀 Server running on http://localhost:3000');
});
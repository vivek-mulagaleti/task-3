const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true // Crucial for httpOnly cookies to be sent back and forth
}));

// Mock Database
const users = [];

// --- ROUTES ---

// 1. Signup Route
app.post('/api/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        const userExists = users.find(u => u.username === username);
        if (userExists) return res.status(400).json({ message: "User already exists" });

        // Hash password securely
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = { id: Date.now(), username, password: hashedPassword };
        users.push(newUser);

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error during registration" });
    }
});

// 2. Login Route (Issues httpOnly Cookie)
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = users.find(u => u.username === username);

        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        // Generate JWT Token
        const token = jwt.sign(
            { id: user.id, username: user.username }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        // Send token inside an httpOnly cookie
        res.cookie('token', token, {
            httpOnly: true, // Prevents XSS attacks
            secure: false,  // Set to true in production (requires HTTPS)
            sameSite: 'lax',
            maxAge: 3600000 // 1 hour expiration
        });

        res.json({ message: "Login successful", username: user.username });
    } catch (error) {
        res.status(500).json({ message: "Server error during login" });
    }
});

// 3. Logout Route (Clears Cookie)
app.post('/api/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: "Logged out successfully" });
});

// 4. Verification Middleware (Protects API Routes)
const verifyToken = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Access denied. No token provided." });

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (error) {
        res.status(400).json({ message: "Invalid or expired token" });
    }
};

// 5. Protected Dashboard API Route
app.get('/api/dashboard', verifyToken, (req, res) => {
    res.json({ 
        message: `Welcome to the secure dashboard, ${req.user.username}!`, 
        secretData: "This data is highly classified and protected by JWT verification." 
    });
});

// 6. Check Auth status (For Frontend page-refresh state handling)
app.get('/api/check-auth', verifyToken, (req, res) => {
    res.json({ authenticated: true, username: req.user.username });
});

app.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));
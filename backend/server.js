const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the parent directory (where web.html is located)
app.use(express.static(path.join(__dirname, '..')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'web.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'signup.html'));
});

// API routes for future functionality
app.post('/api/contact', (req, res) => {
    const { fullName, email, contact, reason, method, additionalInfo } = req.body;
    
    // Here you would typically save to database
    console.log('Contact form submission:', {
        fullName,
        email,
        contact,
        reason,
        method,
        additionalInfo
    });
    
    res.json({ 
        success: true, 
        message: 'Thank you for contacting us! We will get back to you soon.' 
    });
});

app.post('/api/signup', (req, res) => {
    const { fullName, email, password } = req.body;
    
    // Here you would typically save to database
    console.log('Signup form submission:', {
        fullName,
        email,
        password
    });
    
    res.json({ 
        success: true, 
        message: 'Account created successfully!' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});

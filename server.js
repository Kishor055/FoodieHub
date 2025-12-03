// File: server.js
// This is your main Express application file.

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // For allowing cross-origin requests from your frontend
const authRoutes = require('./routes/auth'); // Import your authentication routes
// const { connectDB } = require('./db'); // Assuming you have a separate db connection file

const app = express();
const PORT = process.env.PORT || 3001; // Backend will run on port 3001

// Middleware
app.use(bodyParser.json()); // To parse JSON request bodies
app.use(cors()); // Enable CORS for all routes

// Connect to database (uncomment and implement if using a traditional DB)
// connectDB();

// API Routes
app.use('/api/auth', authRoutes); // All auth-related routes will start with /api/auth

// Simple root route
app.get('/', (req, res) => {
    res.send('FoodieHub Backend API is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

```javascript
// File: routes/auth.js
// This file defines the authentication routes.

const express = require('express');
const bcrypt = require('bcryptjs'); // For hashing passwords
const jwt = require('jsonwebtoken'); // For creating JSON Web Tokens
// const { query } = require('../db'); // Assuming a database query utility
const router = express.Router();

// Secret key for JWTs (MUST be stored securely in environment variables in production)
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
router.post('/register', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Please enter all fields' });
    }

    try {
        // --- Database interaction (Conceptual) ---
        // 1. Check if user already exists
        // const existingUser = await query('SELECT * FROM users WHERE email = $1', [email]);
        // if (existingUser.rows.length > 0) {
        //     return res.status(400).json({ message: 'User already exists' });
        // }

        // 2. Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Save user to database
        // const newUser = await query(
        //     'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
        //     [email, hashedPassword]
        // );

        // --- Simulated Success Response ---
        // In a real app, newUser.rows[0] would contain the registered user info
        const userId = 'simulated-user-id-' + Math.random().toString(36).substring(7);
        const token = jwt.sign({ id: userId, email }, JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({
            message: 'User registered successfully!',
            user: { id: userId, email },
            token
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error during registration' });
    }
});

/**
 * @route POST /api/auth/login
 * @description Authenticate user & get token
 * @access Public
 */
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Please enter all fields' });
    }

    try {
        // --- Database interaction (Conceptual) ---
        // 1. Find user by email
        // const userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
        // if (userResult.rows.length === 0) {
        //     return res.status(400).json({ message: 'Invalid credentials' });
        // }
        // const user = userResult.rows[0];

        // 2. Compare provided password with hashed password in DB
        // const isMatch = await bcrypt.compare(password, user.password);
        // if (!isMatch) {
        //     return res.status(400).json({ message: 'Invalid credentials' });
        // }

        // --- Simulated Success Response ---
        // Simulate finding a user and matching password
        if (email === 'test@example.com' && password === 'password123') { // Simple simulation
             const userId = 'simulated-user-id-testuser';
             const token = jwt.sign({ id: userId, email }, JWT_SECRET, { expiresIn: '1h' });

             res.status(200).json({
                 message: 'Logged in successfully!',
                 user: { id: userId, email },
                 token
             });
        } else {
             return res.status(400).json({ message: 'Invalid credentials' });
        }


    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
});

module.exports = router;

 javascript
// File: db.js
// This file would handle your database connection.
// Example for PostgreSQL using 'pg' module

// const { Pool } = require('pg');

// const pool = new Pool({
//     user: process.env.DB_USER || 'your_db_user',
//     host: process.env.DB_HOST || 'localhost',
//     database: process.env.DB_NAME || 'foodiehub_db',
//     password: process.env.DB_PASSWORD || 'your_db_password',
//     port: process.env.DB_PORT || 5432,
// });

// const connectDB = async () => {
//     try {
//         await pool.connect();
//         console.log('PostgreSQL database connected successfully!');
//         // You can also create tables here if they don't exist
//         // await pool.query(`
//         //     CREATE TABLE IF NOT EXISTS users (
//         //         id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
//         //         email VARCHAR(255) UNIQUE NOT NULL,
//         //         password VARCHAR(255) NOT NULL,
//         //         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//         //     );
//         // `);
//     } catch (err) {
//         console.error('Database connection error:', err);
//         process.exit(1); // Exit process with failure
//     }
// };

// // Export a query function to interact with the database
// module.exports = {
//     query: (text, params) => pool.query(text, params),
//     connectDB
// };


// Example for MongoDB using 'mongoose'

// const mongoose = require('mongoose');

// const connectDB = async () => {
//     try {
//         const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/foodiehub_db';
//         await mongoose.connect(mongoURI, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//             // useCreateIndex: true, // Deprecated in newer versions
//             // useFindAndModify: false // Deprecated in newer versions
//         });
//         console.log('MongoDB database connected successfully!');
//     } catch (err) {
//         console.error('Database connection error:', err);
//         process.exit(1); // Exit process with failure
//     }
// };

// module.exports = { connectDB };


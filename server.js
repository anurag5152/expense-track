const express = require('express');
const http = require('http');
const cors = require('cors');
const mysql = require('mysql2/promise'); // 1. Import mysql2/promise
const bcrypt = require('bcrypt'); // 2. Import bcrypt for hashing
const env = require('dotenv').config(); // Load environment variables from .env file

// Create the Express app instance
const app = express();
const allowedOrigins = [
  'http://localhost:3000',
  'https://your-production-site.com'
];

const corsOptions = {
  origin: allowedOrigins
};

app.use(cors(corsOptions));
app.use(express.json()); // Middleware to parse JSON bodies

// --- 3. MySQL CONNECTION SETUP ---
// Use 'createPool' for a server. It manages multiple connections efficiently.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '', // Use an empty string as a safe default
  database: process.env.DB_NAME || 'project_tracker_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// --- 4. FUNCTION TO INITIALIZE THE DATABASE ---
// This function will run when the server starts.
async function initDb() {
  try {
    // This is the SQL query to create the table IF it doesn't exist
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(60) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    
    // Get a connection from the pool and execute the query
    const [result] = await pool.execute(createTableQuery);
    console.log("Table 'users' is ready.");
    
  } catch (error) {
    console.error("Error initializing database:", error);
    // Exit the process if we can't connect or create the table
    process.exit(1);
  }
}

// --- 5. UPDATED /signup ROUTE ---
app.post('/signup', async (req, res) => {
  console.log('Data from frontend:', req.body);

  const { username, email, password } = req.body;

  // Simple validation
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    // ---
    // A. HASH THE PASSWORD
    // ---
    const saltRounds = 10; // Standard practice
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // ---
    // B. SAVE THE USER TO THE DATABASE
    // ---
    // We use '?' as placeholders to prevent SQL Injection attacks
    const insertQuery = `
      INSERT INTO users (username, email, password) 
      VALUES (?, ?, ?);
    `;
    
    // Execute the query with the user's data
    const [result] = await pool.execute(insertQuery, [username, email, hashedPassword]);

    console.log(`User ${username} created with ID: ${result.insertId}`);

    // Send a success response back to the frontend
    res.status(201).json({
      message: 'User created successfully',
      userId: result.insertId,
      user: username
    });

  } catch (error) {
    // ---
    // C. HANDLE ERRORS
    // ---
    console.error("Error during signup:", error);

    // Check for a specific "duplicate entry" error
    if (error.code === 'ER_DUP_ENTRY') {
      // We can even check which field was duplicate
      if (error.message.includes('username')) {
        return res.status(409).json({ message: 'Username already taken' });
      }
      if (error.message.includes('email')) {
        return res.status(409).json({ message: 'Email already in use' });
      }
    }
    
    // General server error
    res.status(500).json({ message: 'An internal server error occurred' });
  }
});

app.get('/', (req, res) => {
  res.send('This is the homepage!');
});

// --- START THE SERVER ---
const server = http.createServer(app);
const PORT = 5000;

// 6. Call initDb() *before* starting the server
initDb().then(() => {
  server.listen(PORT, () => {
    console.log(`HTTP server running on port ${PORT}`);
  });
});

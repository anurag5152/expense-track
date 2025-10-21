const express = require('express');
const http = require('http');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const env = require('dotenv').config();

const app = express();
const allowedOrigins = [
  'http://localhost:3000',
  'https://your-production-site.com'
];

const corsOptions = {
  origin: allowedOrigins
};

app.use(cors(corsOptions));
app.use(express.json());
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'project_tracker_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function initDb() {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(60) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    
    const [result] = await pool.execute(createTableQuery);
    console.log("Table 'users' is ready.");
    
  } catch (error) {
    console.error("Error initializing database:", error);
    process.exit(1);
  }
}

app.post('/signup', async (req, res) => {
  console.log('Data from frontend:', req.body);

  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // ---
    // B. SAVE THE USER TO THE DATABASE
    // ---
    // We use '?' as placeholders to prevent SQL Injection attacks
    const insertQuery = `
      INSERT INTO users (username, email, password) 
      VALUES (?, ?, ?);
    `;
    
    const [result] = await pool.execute(insertQuery, [username, email, hashedPassword]);

    console.log(`User ${username} created with ID: ${result.insertId}`);

    res.status(201).json({
      message: 'User created successfully',
      userId: result.insertId,
      user: username
    });

  } catch (error) {
    console.error("Error during signup:", error);

    if (error.code === 'ER_DUP_ENTRY') {
      if (error.message.includes('username')) {
        return res.status(409).json({ message: 'Username already taken' });
      }
      if (error.message.includes('email')) {
        return res.status(409).json({ message: 'Email already in use' });
      }
    }
    
    res.status(500).json({ message: 'An internal server error occurred' });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Both email and password are required' });
  }

  try {
    const findUserQuery = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.execute(findUserQuery, [email]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log(`User ${user.username} logged in successfully.`);
    
    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: 'An internal server error occurred' });
  }
});

app.get('/', (req, res) => {
  res.send('This is the homepage');
});

const server = http.createServer(app);
const PORT = 5000;

initDb().then(() => {
  server.listen(PORT, () => {
    console.log(`HTTP server running on port ${PORT}`);
  });
});

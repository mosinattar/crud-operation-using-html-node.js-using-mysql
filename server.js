const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crud_operation'
});

db.connect((err) => {
    if (err) {
        console.error('MySQL connection failed:', err.message);
        process.exit(1);
    }
    console.log('MySQL connected');
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
});

app.post('/register', async (req, res) => {
    const { firstname, lastname, emailid, password } = req.body;

    if (!firstname || !lastname || !emailid || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const insSql = 'INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)';
        db.query(insSql, [firstname, lastname, emailid, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ error: 'Email already registered' });
                }
                console.error('Error inserting data:', err);
                return res.status(500).json({ error: 'Error inserting data' });
            }
            res.status(201).json({ message: 'User registered successfully' });
        });
    } catch (err) {
        console.error('Error hashing password:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

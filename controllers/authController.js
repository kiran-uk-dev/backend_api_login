const db = require('../utils/database');
const bcrypt = require('bcryptjs');
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const userEmail = email.trim().toLowerCase();

        const [users] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [userEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const user = users[0];

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
console.log('Email found:', user.email);
console.log('Password matched:', isMatch);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const userEmail = email.trim().toLowerCase();

        
        const [user] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [userEmail]
        );

        if (user.length > 0) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

      
        const hashedPassword = await bcrypt.hash(password, 10);

       
        await db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name.trim(), userEmail, hashedPassword]
        );

        res.status(201).json({
            message: 'Signup successful!'
        });

    } catch (error) {

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        console.log(error);

        res.status(500).json({
            message: 'Something went wrong'
        });
    }
};


module.exports = {
    login,
    signup
}
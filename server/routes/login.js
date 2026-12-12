const express = require('express');
const router = express.Router();
const User = require('../models/user');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'mahadevharhar!@#StrongSecretKey123';

router.post('/', cors(), async(req, res) => {
    const {email, password} = req.body;

    if(!email || !password){
        return new res.status(400).json({message: "All fields are required."});
    }

    try{
        const user = await User.findOne({email});

        if (!user){
            return res.status(401).json({ message: "Invalid credentials." });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch){
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // Generate JWT
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30m' });
        // In real apps, you'd generate and return a token here
        res.status(200).json({ message: "Login successful", token });
    }
    catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "Internal server error." });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middlewares/auth');

// GET current user details
router.get('/info', authMiddleware, async (req, res) => {
  try {
    const userDoc = await User.findById(req.userId); // exclude password
    if (!userDoc) {
      return res.status(404).json({ message: 'User not found' });
    } 
    const { firstName, lastName, email } = userDoc;
    res.json({ user: { firstName, lastName, email } });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user info
router.put('/update', authMiddleware, async (req, res) => {
  const { firstName, lastName, email, password, confirmPassword } = req.body;
  console.log("User ID from token:", req.userId);
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    if(firstName === "" && lastName === "" && email === "" && password === ""){
      return res.status(400).json({ message: "All fields are empty" });
    }
    // Check if email is changing and is already taken by another user
    if (email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: "Email is already used by another account" });
      }
    }
    
    user.firstName = firstName === ""? user.firstName : firstName;
    user.lastName = lastName === ""? user.lastName : lastName;
    user.email = email === ""? user.email : email;
    user.password = password === ""? user.password : password;

    if (password !== "") {  
      if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();
    res.status(200).json({ message: "Profile updated" });

  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Delete user
router.delete('/delete', authMiddleware, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.userId);
    res.status(200).json({ message: "Account deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

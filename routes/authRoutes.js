const express = require("express");
const router = express.Router();
const User = require("../models/User");
router.post("/register", async (req, res) => {
try {
const { name, email, password } = req.body;
// Validate all inputs
if (!name || !email || !password) {
return res.status(400).json({ message: "All fields are required" });
}
// Check if user already exists
const existingUser = await User.findOne({ email });
if (existingUser) {
return res.status(400).json({ message: "Email already registered" });
}
// Create and save new user
const user = await User.create({ name, email, password });

res.status(201).json({
message: "User registered successfully",
user: { name: user.name, email: user.email }
});
} catch (error) {
console.error(error);
res.status(500).json({ message: "Server Error" });
}
});
module.exports = router;
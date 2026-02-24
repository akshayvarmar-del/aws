const express = require("express");
const app = express();
const PORT = 3000;

// middleware to read JSON
app.use(express.json());

// -------- ROUTES --------

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Express App 🚀");
});

// Login route
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  res.json({
    message: "Login successful",
    email: email
  });
});

// Register route
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  res.json({
    message: "User registered",
    name,
    email
  });
});

// Update password
app.put("/update-password", (req, res) => {
  res.send("Password updated successfully");
});

// Delete user
app.delete("/delete-user", (req, res) => {
  res.send("User deleted");
});

// -------- SERVER --------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


const PORT1 = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log("server is running");
})
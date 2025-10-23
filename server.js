const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');  // <-- did you add this?
// 👉 Nodemailer transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'
  }
});

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/Cuvette', {
}).then(() => {
  console.log("✅ Connected to MongoDB");
}).catch((error) => {
  console.log("❌ Failed to connect to MongoDB:", error);
});

// Define Schema with email instead of name
const LogInSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const LogIn = mongoose.model('LogIn', LogInSchema);

// Middleware to parse incoming form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (like HTML, CSS, JS)
const staticFolder = __dirname;
app.use(express.static(staticFolder));

// Routes
app.get('/login', (req, res) => {
  res.sendFile(path.join(staticFolder, 'login.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(staticFolder, 'signup.html'));
});

// Signup route
app.post('/signup', async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await LogIn.findOne({ email });

    if (existingUser) {
      return res.status(409).send("User already exists. Please login.");
    }

    const newUser = new LogIn({ email, password });
    await newUser.save();

    console.log("✅ User signed up:", newUser);
    res.sendFile(path.join(staticFolder, 'index.html'));
  } catch (err) {
    console.error("❌ Signup error:", err);
    res.status(500).send("Error signing up user.");
  }
});


// Login route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await LogIn.findOne({ email });

  if (!user) {
    console.log("User not found");
    return res.redirect('/signup');
  }

  if (user.password !== password) {
    console.log("Incorrect password");
    return res.status(401).send("Incorrect password");
  }

  console.log("User logged in:", email);

  // 👉 SEND EMAIL here after successful login
  const mailOptions = {
    from: 'your-email@gmail.com',   // from your email
    to: email,                      // user's email
    subject: 'Login Successful!',
    text: `Hello ${email}, you have successfully logged in!`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.log('Error sending email:', error);
    }
    console.log('Email sent successfully:', info.response);
  });

  res.sendFile(path.join(staticFolder, 'index.html'));
});


// Start the server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}/login`));

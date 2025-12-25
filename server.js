const express = require("express");
const path = require("path");
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
const PORT = 3000;

// JSON body parsing
app.use(express.json());

// Static folders
app.use(express.static(path.join(__dirname, "public")));
app.use("/dist", express.static(path.join(__dirname, "dist")));

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('Connected to MongoDB Atlas');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Define User schema
const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

// Define Entry schema
const entrySchema = new mongoose.Schema({
  name: String,
  pno: String,
  bikeNo: String,
  cno: String,
  date: String,
  time: String,
  paymentType: String,
  amount: String
});
const Entry = mongoose.model('Entry', entrySchema);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Register endpoint: stores hashed password
app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  try {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const user = new User({ email, passwordHash: hash });
    await user.save();
    res.json({ success: true, id: user._id });
  } catch (err) {
    if (err.code === 11000) { // Duplicate key error
      return res.status(409).json({ error: 'User already exists' });
    }
    res.status(500).json({ error: 'Database error' });
  }
});

// Login endpoint: verifies password against stored hash
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = bcrypt.compareSync(password, user.passwordHash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    // For demo purposes we return a simple success response.
    res.json({ success: true, userId: user._id });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Simple debug endpoint
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express.js with MongoDB!' });
});

// Get items
app.get('/api/items', async (req, res) => {
  try {
    const items = await Entry.find().sort({ _id: -1 });
    res.json({ items });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// Create item
app.post('/api/items', async (req, res) => {
  const { name, pno, bikeNo, cno, date, time, paymentType, amount } = req.body;
  try {
    const entry = new Entry({ name, pno, bikeNo, cno, date, time, paymentType, amount });
    await entry.save();
    res.json({ success: true, id: entry._id });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// Delete item
app.delete('/api/items/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const result = await Entry.findByIdAndDelete(id);
    if (!result) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// Serve index.html for any other route (SPA support)
app.get(/.*/, (req, res) => {
  // Avoid catching API routes
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const email = 'niyamsavale108@gmail.com';
const password = 'Niyam@2508';

// Connect to MongoDB Atlas
mongoose.connect('mongodb+srv://nsbick:niyam2508@cluster0.uqtnk23.mongodb.net/webdesign?appName=Cluster0').then(async () => {
  console.log('Connected to MongoDB Atlas');

  // Define User schema
  const userSchema = new mongoose.Schema({
    email: { type: String, unique: true, required: true },
    passwordHash: { type: String, required: true }
  });
  const User = mongoose.model('User', userSchema);

  try {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const user = new User({ email, passwordHash: hash });
    await user.save();
    console.log('Demo user created with id', user._id);
  } catch (err) {
    if (err.code === 11000) {
      console.log('User already exists:', email);
    } else {
      console.error('Database error:', err.message);
    }
  } finally {
    mongoose.connection.close();
  }
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

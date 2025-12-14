const mongoose = require('mongoose');
const User = mongoose.model('User');

const register = async (req, res) => {
  try {
    const { email, name, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ message: 'email already registered' });

    const user = new User({ email: email.toLowerCase(), name: name || '', passwordHash: '' });
    user.setPassword(password);

    await user.save();

    return res.status(201).json({ message: 'registered' });
  } catch (err) {
    return res.status(500).json({ message: 'server error', error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !user.validPassword(password)) {
      return res.status(401).json({ message: 'invalid credentials' });
    }

    const token = user.generateJwt();
    return res.status(200).json({ token });
  } catch (err) {
    return res.status(500).json({ message: 'server error', error: err.message });
  }
};

module.exports = { register, login };


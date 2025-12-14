const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.substring(7) : null;

  if (!token) return res.status(401).json({ message: 'missing token' });

  try {
    const secret = process.env.JWT_SECRET || 'travlr_secret_change_me';
    req.user = jwt.verify(token, secret);
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'invalid token' });
  }
};

module.exports = { requireAuth };


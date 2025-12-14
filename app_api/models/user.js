const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: { type: String, default: '' },
  passwordHash: { type: String, required: true }
}, { timestamps: true });

userSchema.methods.setPassword = function (password) {
  this.passwordHash = bcrypt.hashSync(password, 10);
};

userSchema.methods.validPassword = function (password) {
  return bcrypt.compareSync(password, this.passwordHash);
};

userSchema.methods.generateJwt = function () {
  const secret = process.env.JWT_SECRET || 'travlr_secret_change_me';
  const expiresIn = '2h';

  return jwt.sign(
    { _id: this._id, email: this.email, name: this.name },
    secret,
    { expiresIn }
  );
};

mongoose.model('User', userSchema);


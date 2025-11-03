const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  fullName: { type: String, default: '' },
  avatarUrl: { type: String, default: '' },
  status: { type: Boolean, default: false },
  role: { type: String, enum: ['USER','MOD','ADMIN'], default: 'USER' }, // simple role as string for demo
  loginCount: { type: Number, default: 0, min: 0 },
  isDelete: { type: Boolean, default: false }
}, { timestamps: true });

UserSchema.pre('save', async function(next) {
  try {
    if (this.isModified('password')) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = mongoose.model('User', UserSchema);

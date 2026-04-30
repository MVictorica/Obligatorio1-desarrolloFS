import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['traveler', 'admin'], default: 'traveler' },
  plan: { type: String, enum: ['plus', 'premium'], default: 'plus' },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
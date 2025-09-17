// models/Bill.js
import mongoose from 'mongoose';

const billSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'completed', 'skipped'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Bill', billSchema);
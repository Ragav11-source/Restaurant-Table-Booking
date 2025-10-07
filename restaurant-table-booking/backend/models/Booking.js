import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  email: String,
  phone: String,
  date: String,
  time: String,
  guests: Number,
  tableNo: Number,
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);

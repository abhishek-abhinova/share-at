const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: String,
  category: String,
  images: [String],
  description: String,
  quantity: Number
});

const donationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ngo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [itemSchema],
  status: { type: String, enum: ['pending','accepted','picked','delivered','rejected'], default: 'pending' },
  pickupDate: Date,
  address: String,
  receiptUrl: String
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);

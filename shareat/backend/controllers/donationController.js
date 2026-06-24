const Donation = require('../models/Donation');

exports.createDonation = async (req, res) => {
  try {
    const { items, pickupDate, address, ngo } = req.body;
    const donation = await Donation.create({ donor: req.user.id, ngo, items, pickupDate, address });
    res.json(donation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ $or: [{ donor: req.user.id }, { ngo: req.user.id }] }).populate('donor ngo', 'name email');
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id).populate('donor ngo', 'name email');
    res.json(donation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Not found' });
    donation.status = status;
    await donation.save();
    res.json(donation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

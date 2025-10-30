// controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const twilio = require('twilio');

const otpStore = {};  // In-memory store; use DB or Redis in production

const twilioClient = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);
const twilioPhoneNumber = process.env.TWILIO_PHONE;

function normalizeMobile(mobile) {
  if (mobile.startsWith('+')) return mobile;
  return `+91${mobile}`;
}

exports.requestOtp = async (req, res) => {
  const { name, mobile } = req.body;
  if (!name || !mobile) {
    return res.status(400).json({ message: 'Name and mobile are required' });
  }
  try {
    const normalizedMobile = normalizeMobile(mobile);

    let user = await User.findOne({ mobile: normalizedMobile });
    if (!user) {
      user = new User({ name, mobile: normalizedMobile });
      await user.save();
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[normalizedMobile] = {
      otp,
      expires: Date.now() + 5 * 60 * 1000,
    };

    await twilioClient.messages.create({
      body: `Your OTP code is: ${otp}`,
      from: twilioPhoneNumber,
      to: normalizedMobile
    });

    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (err) {
    console.error('OTP send error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.verifyOtp = async (req, res) => {
  const { mobile, otp } = req.body;
  if (!mobile || !otp) {
    return res.status(400).json({ message: 'Mobile and OTP are required' });
  }
  const normalizedMobile = normalizeMobile(mobile);
  const record = otpStore[normalizedMobile];
  if (!record) {
    return res.status(400).json({ message: 'No OTP request found for this mobile number' });
  }
  if (Date.now() > record.expires) {
    delete otpStore[normalizedMobile];
    return res.status(400).json({ message: 'OTP expired' });
  }
  if (otp !== record.otp) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }
  try {
    delete otpStore[normalizedMobile];
    const user = await User.findOne({ mobile: normalizedMobile });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const token = jwt.sign(
      { userId: user._id, mobile: user.mobile },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(200).json({
      token,
      user: { id: user._id, name: user.name, mobile: user.mobile }
    });
  } catch (err) {
    console.error('Error verifying OTP:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

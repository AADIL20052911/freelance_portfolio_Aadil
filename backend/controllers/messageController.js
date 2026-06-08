const asyncHandler = require('express-async-handler');
const Message = require('../models/Message');
const { sendContactEmail } = require('../utils/email');

exports.createMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error('Please provide name, email and message');
  }

  const saved = await Message.create({ name, email, message });

  // Send notification email in background
  try {
    await sendContactEmail({ name, email, message });
  } catch (err) {
    console.warn('Failed to send contact email:', err.message);
  }

  res.status(201).json({ message: 'Message received', data: saved });
});

exports.getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages);
});

exports.markRead = asyncHandler(async (req, res) => {
  const message = await Message.findById(req.params.id);
  if (!message) {
    res.status(404);
    throw new Error('Message not found');
  }
  message.read = true;
  await message.save();
  res.json(message);
});

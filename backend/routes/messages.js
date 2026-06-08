const express = require('express');
const router = express.Router();
const {
  createMessage,
  getMessages,
  markRead,
} = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.route('/').post(createMessage).get(protect, getMessages);
router.route('/:id/read').patch(protect, markRead);

module.exports = router;

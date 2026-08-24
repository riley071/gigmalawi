const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  getConversations,
  getMessagesWithUser,
  sendMessage,
} = require("../controllers/messageController");

router.get("/", protect, getConversations);
router.get("/:otherUserId", protect, getMessagesWithUser);
router.post("/", protect, sendMessage);

module.exports = router;

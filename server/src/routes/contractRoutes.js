const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  getMyContracts,
  getContractById,
} = require("../controllers/contractController");

// Get all contracts for logged-in user
router.get("/", protect, getMyContracts);

// Get single contract by ID
router.get("/:id", protect, getContractById);

module.exports = router;

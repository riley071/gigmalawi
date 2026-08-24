const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getPendingVerifications,
  getVerificationById,
  approveVerification,
  rejectVerification,
} = require("../controllers/adminVerificationController");

router.get(
  "/verifications/pending",
  protect,
  authorizeRoles("ADMIN"),
  getPendingVerifications,
);

router.get(
  "/verifications/:id",
  protect,
  authorizeRoles("ADMIN"),
  getVerificationById,
);

router.put(
  "/verifications/:id/approve",
  protect,
  authorizeRoles("ADMIN"),
  approveVerification,
);

router.put(
  "/verifications/:id/reject",
  protect,
  authorizeRoles("ADMIN"),
  rejectVerification,
);

module.exports = router;

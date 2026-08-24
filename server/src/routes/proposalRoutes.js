const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  createProposal,
  getMyProposals,
  getJobProposals,
  acceptProposal,
  rejectProposal,
} = require("../controllers/proposalController");

router.post("/", protect, authorizeRoles("FREELANCER"), createProposal);
router.get(
  "/my-proposals",
  protect,
  authorizeRoles("FREELANCER"),
  getMyProposals,
);
router.get("/job/:jobId", protect, getJobProposals);
router.put("/:id/accept", protect, authorizeRoles("CLIENT"), acceptProposal);
router.put("/:id/reject", protect, authorizeRoles("CLIENT"), rejectProposal);

module.exports = router;

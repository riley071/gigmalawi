const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  getPlans,
  getMySubscription,
  createCheckout,
  getAdminSubscriptions,
} = require("../controllers/subscriptionController");

router.get("/plans", getPlans);
router.get("/me", protect, getMySubscription);
router.post("/checkout", protect, authorizeRoles("CLIENT"), createCheckout);
router.get(
  "/admin/all",
  protect,
  authorizeRoles("ADMIN"),
  getAdminSubscriptions,
);

module.exports = router;

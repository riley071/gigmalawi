const express = require("express");
const reviewController = require("../controllers/reviewController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/provider/:providerId", reviewController.getProviderReviews);

// Protected routes (CLIENT only for creation)
router.get(
  "/my-reviews",
  authenticate,
  authorize(["FREELANCER"]),
  reviewController.getMyReviews,
);
router.post(
  "/",
  authenticate,
  authorize(["CLIENT"]),
  reviewController.createReview,
);
router.put("/:id", authenticate, reviewController.updateReview);
router.delete("/:id", authenticate, reviewController.deleteReview);

module.exports = router;

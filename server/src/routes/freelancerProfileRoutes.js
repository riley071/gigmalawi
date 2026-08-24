const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  getMyFreelancerProfile,
  updateMyFreelancerProfile,
  submitFreelancerVerification,
  addPortfolioItem,
  addEducation,
  addCertification,
} = require("../controllers/freelancerProfileController");

router.get(
  "/me",
  protect,
  authorizeRoles("FREELANCER"),
  getMyFreelancerProfile,
);
router.put(
  "/me",
  protect,
  authorizeRoles("FREELANCER"),
  updateMyFreelancerProfile,
);
router.post(
  "/me/submit-verification",
  protect,
  authorizeRoles("FREELANCER"),
  submitFreelancerVerification,
);

router.post(
  "/me/portfolio",
  protect,
  authorizeRoles("FREELANCER"),
  addPortfolioItem,
);
router.post(
  "/me/education",
  protect,
  authorizeRoles("FREELANCER"),
  addEducation,
);
router.post(
  "/me/certifications",
  protect,
  authorizeRoles("FREELANCER"),
  addCertification,
);

module.exports = router;

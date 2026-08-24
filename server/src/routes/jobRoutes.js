const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
} = require("../controllers/jobController");

router.get("/", getAllJobs);
router.get("/my-jobs", protect, authorizeRoles("CLIENT"), getMyJobs);
router.get("/:id", getJobById);
router.post("/", protect, authorizeRoles("CLIENT"), createJob);

module.exports = router;

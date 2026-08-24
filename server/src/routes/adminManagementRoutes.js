const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  getAllUsers,
  updateUserStatus,
  getAllJobsAdmin,
  getAllContractsAdmin,
} = require("../controllers/adminManagementController");

router.get("/users", protect, authorizeRoles("ADMIN"), getAllUsers);
router.put(
  "/users/:id/status",
  protect,
  authorizeRoles("ADMIN"),
  updateUserStatus,
);

router.get("/jobs", protect, authorizeRoles("ADMIN"), getAllJobsAdmin);
router.get(
  "/contracts",
  protect,
  authorizeRoles("ADMIN"),
  getAllContractsAdmin,
);

module.exports = router;

const express = require("express");
const locationController = require("../controllers/locationController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", locationController.getLocations);
router.get("/:id", locationController.getLocation);

// Admin routes
router.post(
  "/",
  authenticate,
  authorize(["ADMIN"]),
  locationController.createLocation,
);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  locationController.updateLocation,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  locationController.deleteLocation,
);

module.exports = router;

const express = require("express");
const serviceController = require("../controllers/serviceController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", serviceController.getServices);
router.get("/search", serviceController.searchServices);
router.get("/:id", serviceController.getService);
router.get("/category/:categoryId", serviceController.getServicesByCategory);

// Admin routes
router.post(
  "/",
  authenticate,
  authorize(["ADMIN"]),
  serviceController.createService,
);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  serviceController.updateService,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  serviceController.deleteService,
);

module.exports = router;

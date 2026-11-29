const express = require("express");
const categoryController = require("../controllers/categoryController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", categoryController.getCategories);
router.get("/:id", categoryController.getCategory);
router.get("/:categoryId/services", categoryController.getServicesByCategory);

// Admin routes
router.post(
  "/",
  authenticate,
  authorize(["ADMIN"]),
  categoryController.createCategory,
);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  categoryController.updateCategory,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  categoryController.deleteCategory,
);

module.exports = router;

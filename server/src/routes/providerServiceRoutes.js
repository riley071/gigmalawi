const express = require("express");
const providerServiceController = require("../controllers/providerServiceController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get(
  "/provider/:providerId",
  providerServiceController.getProviderServices,
);

// Protected routes (FREELANCER only)
router.get(
  "/my-services",
  authenticate,
  authorize(["FREELANCER"]),
  providerServiceController.getMyServices,
);
router.post(
  "/",
  authenticate,
  authorize(["FREELANCER"]),
  providerServiceController.addServiceToProvider,
);
router.put(
  "/:id",
  authenticate,
  authorize(["FREELANCER"]),
  providerServiceController.updateProviderService,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["FREELANCER"]),
  providerServiceController.removeServiceFromProvider,
);

module.exports = router;

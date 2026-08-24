const express = require("express");
const router = express.Router();

const {
  getHomePageData,
  getPublicFreelancers,
} = require("../controllers/publicController");

router.get("/home", getHomePageData);
router.get("/freelancers", getPublicFreelancers);

module.exports = router;

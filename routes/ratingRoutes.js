const express = require("express");

const router = express.Router();

const {
  submitRating,
  getStoreRatings
} = require("../controllers/ratingController");

router.post("/", submitRating);

router.get("/", getStoreRatings);

module.exports = router;
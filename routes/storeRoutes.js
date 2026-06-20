const express = require("express");

const router = express.Router();

const {
  createStore,
  getStores
} = require("../controllers/storeController");

router.post("/", createStore);

router.get("/", getStores);

module.exports = router;
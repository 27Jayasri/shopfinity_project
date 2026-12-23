const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET
router.get("/", async (req, res) => {
  const data = await Product.find();
  res.send(data);
});

// POST
router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.send(product);
});

module.exports = router;
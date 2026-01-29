import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// ADD product to cart
router.post("/", async (req, res) => {
  try {
    const cart = await Cart.create({
      products: [req.body]
    });

    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

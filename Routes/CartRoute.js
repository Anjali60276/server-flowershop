const express = require("express");
const authuser = require("../Middleware/Authuser");
const {
  AddToCart,
  GetCart,
  UpdateCartItem,
  RemoveFromCart,
  ClearCart
} = require("../Controller/CartController");

const router = express.Router();

router.post("/AddToCart", authuser, AddToCart);
router.get("/GetCart", authuser, GetCart);
router.put("/UpdateCartItem", authuser, UpdateCartItem);
router.delete("/RemoveFromCart/:productId", authuser, RemoveFromCart);
router.delete("/ClearCart", authuser, ClearCart);

module.exports = router;
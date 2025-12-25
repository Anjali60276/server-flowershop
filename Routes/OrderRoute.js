const express = require("express");
const authuser = require("../Middleware/Authuser");
const {
  CreateOrder,
  GetUserOrders,
  GetAllOrders,
  GetOrderById,
  UpdateOrderStatus,
  DeleteOrder
} = require("../Controller/OrderController");

const router = express.Router();

router.post("/CreateOrder", authuser, CreateOrder);
router.get("/GetUserOrders", authuser, GetUserOrders);
router.get("/GetAllOrders", GetAllOrders);
router.get("/GetOrderById/:oid", GetOrderById);
router.put("/UpdateOrderStatus/:oid", UpdateOrderStatus);
router.delete("/DeleteOrder/:oid", DeleteOrder);

module.exports = router;
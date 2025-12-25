const Order = require("../Model/OrderModel");
const Cart = require("../Model/CartModel");
const Product = require("../Model/ProductModel");

// Create order
const CreateOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { shipping, paymentMethod } = req.body;

    if (!shipping || !shipping.address || !shipping.phone) {
      return res
        .status(400)
        .json({ message: "Shipping address and phone are required" });
    }

    const cart = await Cart.findOne({ userId }).populate("items.productId");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const orderItems = cart.items.map((item) => ({
      productId: item.productId._id,
      productName: item.productId.pname,
      quantity: item.quantity,
      price: item.price,
    }));

    const newOrder = new Order({
      userId,
      items: orderItems,
      totalAmount: cart.totalAmount,
      shippingAddress: shipping.address,
      phone: shipping.phone,
      shippingName: shipping.name,
      city: shipping.city,
      state: shipping.state,
      country: shipping.country,
      pincode: shipping.pincode,
      instructions: shipping.instructions || "",
      paymentMethod: paymentMethod || "Cash on Delivery",
    });

    await newOrder.save();
    await Cart.findOneAndDelete({ userId });

    res
      .status(201)
      .json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { CreateOrder };

// Get user orders
const GetUserOrders = async (req, res) => {
  try {
    const userId = req.userId;
    const orders = await Order.find({ userId }).sort({ orderDate: -1 });
    res.status(200).json({ message: "Orders fetched", orders });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all orders (Admin)
const GetAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email phone")
      .sort({ orderDate: -1 });
    res.status(200).json({ message: "All orders fetched", orders });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get order by ID
const GetOrderById = async (req, res) => {
  try {
    const { oid } = req.params;
    const order = await Order.findById(oid)
      .populate("userId", "name email phone")
      .populate("items.productId");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order found", order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update order status (Admin)
const UpdateOrderStatus = async (req, res) => {
  try {
    const { oid } = req.params;
    const { status } = req.body;

    const validStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(oid, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order status updated", order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete order (Admin)
const DeleteOrder = async (req, res) => {
  try {
    const { oid } = req.params;
    const order = await Order.findByIdAndDelete(oid);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order deleted", order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  CreateOrder,
  GetUserOrders,
  GetAllOrders,
  GetOrderById,
  UpdateOrderStatus,
  DeleteOrder,
};

import Order from "../models/Order.js";
import Product from "../models/Product.js";

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const addOrderItems = async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    return res.status(400).json({ message: "No order items" });
  }

  try {
    // Resolve products by custom id or mongo id
    const resolvedItems = await Promise.all(
      orderItems.map(async (item) => {
        let productObj = await Product.findOne({ id: item.id });
        if (!productObj) {
          productObj = await Product.findById(item.id);
        }
        if (!productObj) {
          throw new Error(`Product not found: ${item.id}`);
        }
        return {
          name: item.name,
          quantity: item.quantity,
          image: item.images[0] || item.image || "",
          price: item.price,
          product: productObj._id,
          selectedSize: item.selectedSize || "M",
          selectedColor: item.selectedColor || "Black",
        };
      })
    );

    const order = new Order({
      user: req.user._id,
      orderItems: resolvedItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email");

    if (order) {
      // Check if logged in user is the owner or admin
      if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
        return res.status(403).json({ message: "Not authorized to view this order" });
      }
      res.json(order);
    } else {
      res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

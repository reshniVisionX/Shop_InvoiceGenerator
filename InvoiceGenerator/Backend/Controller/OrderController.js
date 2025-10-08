const Order = require('../Models/Order');

// ✅ Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { name, phno, totalOrders, totalPrice } = req.body;

    // Basic validation
    if (!name || !phno || !totalOrders || !totalPrice) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newOrder = new Order({
      name,
      phno,
      totalOrders,
      totalPrice
    });

    await newOrder.save();
     console.log("Order created")
    res.status(201).json({ message: "Order created successfully", order: newOrder });
   
  } catch (err) {
    console.log("Err ",err.message)
    res.status(500).json({ error: err.message });

  }
};

// ✅ Get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

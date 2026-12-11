const Order = require("../model/order");
const Product = require("../model/product");
const User = require("../model/user");

const getAdminStats = async (req, res) => {
  try {
    // Implementation for fetching admin statistics
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalOrders = await Order.countDocuments({});
    const totalProducts = await Product.countDocuments({});

    const orders = await Order.find({});
    const totalRevenueDate = orders.reduce(
      (acc, order) => acc + order.totalAmount,
      0,
    );
    res.json({
      totalUsers,
      totalOrders,
      totalProducts,
      totalRevenue: totalRevenueDate,
    });
  } catch (error) {
    res.status(500).json({ message: "error fetching stats", error });
  }
};
module.exports = { getAdminStats };

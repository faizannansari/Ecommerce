const Razorpay = require("razorpay");
const crypto = require("crypto");
dotenv = require("dotenv").config();

const createdOrder = async (req, res) => {
  try {
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    const amount = Number(req.body.amount ?? req.body.amout);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: "Invalid payment amount" });
    }
    const options = {
      amount: amount * 100, // Amount in paise
      currency: "INR",
      receipt: crypto.randomBytes(10).toString("hex"), // Generate a random receipt ID
    };
    const order = await instance.orders.create(options);
    res.status(200).json({ ...order, key: process.env.RAZORPAY_KEY_ID });
  } catch (error) {
    // console.error("Error creating order:", error);
    res.status(500).json({ error: "server error" });
  }
};
const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");
    if (generatedSignature === razorpay_signature) {
      res.status(200).json({ message: "Payment verified successfully" });
    } else {
      res.status(400).json({ message: "payment verification failed" });
    }
  } catch (error) {
    res.status(500).json({ error: "server error" });
  }
};
module.exports = {
  createdOrder,
  verifyPayment,
};

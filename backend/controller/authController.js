const User = require("../model/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendmail");
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};
//register
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "user already exits" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email, password: hashpassword });
    if (user) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const message = `welcome to shopNest${name}! Thanks you for registertion 
      with us.
      we are excited to have you as part of our community.
      To complete your registertion,please use the following one-Time password(otp):
      Your Otp for shopnest registertion is:${otp}`;
      await sendEmail(
        email,
        "welcome to shopnest-your otp for registertion",
        message,
      );
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "invalid user data" });
    }
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

//login
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};

//getuser
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
};
module.exports = {
  registerUser,
  loginUser,
  getUsers,
};

const admin = async (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "acess denid,admin only" });
  }
};
module.exports = { admin };

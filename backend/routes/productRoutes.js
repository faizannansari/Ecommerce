const express = require("express");

const { protect } = require("../middleware/authmiddleware");
const { admin } = require("../middleware/adminMiddleware");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controller/productController");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const router = express.Router();
//all product
router
  .route("/")
  .get(getProducts)
  .post(protect, admin, upload.single("image"), createProduct);
//specfic product
router
  .route("/:id")
  .get(getProductById)
  .put(protect, admin, upload.single("image"), updateProduct)
  .delete(protect, admin, deleteProduct);
module.exports = router;

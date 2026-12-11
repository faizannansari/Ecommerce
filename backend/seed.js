const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./model/user");
const Product = require("./model/product");
const Order = require("./model/order");
const connectDB = require("./config/db");

// Connect to MongoDB using the same config as the app
require("dotenv").config();

// Function to seed the database
async function seedDatabase() {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log("Cleared existing data");

    // Create dummy users
    const hashedPassword1 = await bcrypt.hash("password123", 10);
    const hashedPassword2 = await bcrypt.hash("password456", 10);
    const hashedPassword3 = await bcrypt.hash("admin123", 10);

    const users = await User.insertMany([
      {
        name: "John Doe",
        email: "john@example.com",
        password: hashedPassword1,
        role: "user",
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: hashedPassword2,
        role: "user",
      },
      {
        name: "Admin User",
        email: "admin@example.com",
        password: hashedPassword3,
        role: "admin",
      },
    ]);
    console.log("✓ Users created:", users.length);
    console.log("\n📝 LOGIN CREDENTIALS:");
    console.log("====================");
    console.log("Regular User 1:");
    console.log("  Email: john@example.com");
    console.log("  Password: password123");
    console.log("\nRegular User 2:");
    console.log("  Email: jane@example.com");
    console.log("  Password: password456");
    console.log("\nAdmin User:");
    console.log("  Email: admin@example.com");
    console.log("  Password: admin123");
    console.log("====================\n");

    // Create dummy products
    const products = await Product.insertMany([
      {
        name: "Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation",
        price: 79.99,
        category: "Electronics",
        stock: 50,
        imageUrl: "https://via.placeholder.com/400?text=Headphones",
        rating: 4.5,
        numReviews: 120,
      },
      {
        name: "USB-C Cable",
        description: "Durable 2-meter USB-C charging and data cable",
        price: 12.99,
        category: "Accessories",
        stock: 200,
        imageUrl: "https://via.placeholder.com/400?text=USB-Cable",
        rating: 4.8,
        numReviews: 350,
      },
      {
        name: "Smartphone Stand",
        description: "Adjustable phone stand for desk and table",
        price: 24.99,
        category: "Accessories",
        stock: 75,
        imageUrl: "https://via.placeholder.com/400?text=Phone+Stand",
        rating: 4.3,
        numReviews: 89,
      },
      {
        name: "Mechanical Keyboard",
        description: "RGB mechanical keyboard with Cherry MX switches",
        price: 129.99,
        category: "Electronics",
        stock: 30,
        imageUrl: "https://via.placeholder.com/400?text=Keyboard",
        rating: 4.7,
        numReviews: 256,
      },
      {
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with 2.4GHz receiver",
        price: 39.99,
        category: "Electronics",
        stock: 100,
        imageUrl: "https://via.placeholder.com/400?text=Wireless+Mouse",
        rating: 4.4,
        numReviews: 178,
      },
      {
        name: "Monitor Arm",
        description: "Adjustable dual monitor arm mount",
        price: 59.99,
        category: "Accessories",
        stock: 45,
        imageUrl: "https://via.placeholder.com/400?text=Monitor+Arm",
        rating: 4.6,
        numReviews: 92,
      },
      {
        name: "Laptop Cooling Pad",
        description: "Portable laptop cooler with USB power",
        price: 44.99,
        category: "Accessories",
        stock: 60,
        imageUrl: "https://via.placeholder.com/400?text=Cooling+Pad",
        rating: 4.2,
        numReviews: 67,
      },
      {
        name: "External SSD 1TB",
        description: "Fast external solid state drive with 1TB capacity",
        price: 149.99,
        category: "Electronics",
        stock: 25,
        imageUrl: "https://via.placeholder.com/400?text=External+SSD",
        rating: 4.9,
        numReviews: 423,
      },
    ]);
    console.log("✓ Products created:", products.length);

    // Create dummy orders
    const orders = await Order.insertMany([
      {
        user: users[0]._id,
        items: [
          {
            productId: products[0]._id,
            qty: 1,
            price: products[0].price,
          },
          {
            productId: products[1]._id,
            qty: 2,
            price: products[1].price,
          },
        ],
        totalAmount: products[0].price + products[1].price * 2,
        address: {
          fullName: "John Doe",
          street: "123 Main Street",
          city: "New York",
          state: "NY",
          postalCode: "10001",
          country: "USA",
        },
        paymentId: "pay_1234567890",
        status: "delivered",
      },
      {
        user: users[1]._id,
        items: [
          {
            productId: products[3]._id,
            qty: 1,
            price: products[3].price,
          },
          {
            productId: products[4]._id,
            qty: 1,
            price: products[4].price,
          },
        ],
        totalAmount: products[3].price + products[4].price,
        address: {
          fullName: "Jane Smith",
          street: "456 Oak Avenue",
          city: "Los Angeles",
          state: "CA",
          postalCode: "90001",
          country: "USA",
        },
        paymentId: "pay_0987654321",
        status: "shipped",
      },
      {
        user: users[0]._id,
        items: [
          {
            productId: products[7]._id,
            qty: 1,
            price: products[7].price,
          },
        ],
        totalAmount: products[7].price,
        address: {
          fullName: "John Doe",
          street: "123 Main Street",
          city: "New York",
          state: "NY",
          postalCode: "10001",
          country: "USA",
        },
        paymentId: "pay_1111111111",
        status: "pending",
      },
    ]);
    console.log("✓ Orders created:", orders.length);

    console.log("\n✓ Database seeded successfully!");
    console.log("Summary:");
    console.log(`  - ${users.length} users created`);
    console.log(`  - ${products.length} products created`);
    console.log(`  - ${orders.length} orders created`);

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
    mongoose.connection.close();
    process.exit(1);
  }
}

// Connect and seed
connectDB()
  .then(() => {
    console.log("Connected to MongoDB");
    seedDatabase();
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

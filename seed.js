require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");
const Product = require("./models/product");
const Order = require("./models/order");

const sampleProducts = [
  { name: "Shoe", category: "men", price: 50, stock: 100 },
  { name: "Socks", category: "men", price: 10, stock: 100 },
  { name: "Shirt", category: "men", price: 25, stock: 100 },
  { name: "Jeans", category: "men", price: 45, stock: 100 },
  { name: "Watch", category: "accessories", price: 120, stock: 100 },
  { name: "Wallet", category: "accessories", price: 30, stock: 100 },
  { name: "Belt", category: "accessories", price: 15, stock: 100 },
];

// Each inner array is one order; people tend to buy the same items together
const orderPlans = [
  [["Shoe", "Socks"], ["Shirt", "Jeans"]],
  [["Shoe", "Socks", "Belt"]],
  [["Watch", "Wallet"], ["Shoe", "Socks"]],
  [["Shirt", "Jeans", "Belt"]],
  [["Watch", "Wallet", "Belt"]],
  [["Shoe", "Socks"], ["Watch", "Wallet"]],
  [["Shirt", "Jeans"], ["Shoe", "Socks"]],
  [["Watch", "Wallet"]],
  [["Jeans", "Belt"], ["Shirt", "Jeans"]],
  [["Shoe", "Socks", "Shirt"]],
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Remove old sample data so you can run this more than once
  const oldUsers = await User.find({ email: /@sample\.com$/ });
  await Order.deleteMany({ user: { $in: oldUsers.map((u) => u._id) } });
  await User.deleteMany({ email: /@sample\.com$/ });

  // Create products only if they don't exist yet
  const products = {};
  for (const p of sampleProducts) {
    products[p.name] = (await Product.findOne({ name: p.name })) || (await Product.create(p));
  }

  const password = await bcrypt.hash("123456", 10);

  for (let i = 0; i < orderPlans.length; i++) {
    const user = await User.create({
      name: `Sample User ${i + 1}`,
      email: `user${i + 1}@sample.com`,
      password,
      role: "user",
    });

    for (const names of orderPlans[i]) {
      const items = names.map((n) => ({ product: products[n]._id, quantity: 1 }));
      const totalPrice = names.reduce((sum, n) => sum + products[n].price, 0);
      await Order.create({ user: user._id, items, totalPrice });
    }
  }

  console.log("Sample data added");
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
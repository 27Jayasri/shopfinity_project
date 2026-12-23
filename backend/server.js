const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/shopfinity")
.then(()=>console.log("MongoDB Connected"));

const Product = require("./models/Product");

// ROUTES
app.use("/products", require("./routes/products"));
app.use("/auth", require("./routes/auth"));

// DEFAULT PRODUCTS
const seedProducts = async () => {
  const count = await Product.countDocuments();

  if (count === 0) {
    await Product.insertMany([
      {
        name: "Women Kurti",
        price: 999,
        category: "Women",
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"
      },
      {
        name: "Men Shirt",
        price: 799,
        category: "Men",
        image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd53"
      },
      {
        name: "Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
      },
      {
        name: "Groceries Pack",
        price: 499,
        category: "Grocery",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e"
      }
    ]);
  }
};

seedProducts();

app.listen(5000, ()=>console.log("Server running on 5000"));
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import { products } from "../frontend/src/data/products.ts";

// Routes
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();

// Auto-seed database
const seedDatabaseIfNeeded = async () => {
  try {
    console.log("Syncing database products automatically...");
    await Product.deleteMany({});
    const sampleProducts = products.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice,
      images: product.images,
      sizes: product.sizes,
      colors: product.colors,
      rating: product.rating,
      reviewCount: product.reviewCount,
      description: product.description,
      tags: product.tags,
      inStock: product.inStock,
    }));
    await Product.insertMany(sampleProducts);
    console.log(`${sampleProducts.length} products synchronized successfully!`);
  } catch (error) {
    console.error(`Auto-seeding failed: ${error.message}`);
  }
};

// Connect Database & Auto-seed
const startDB = async () => {
  await connectDB();
  await seedDatabaseIfNeeded();
};
startDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Root Check
app.get("/", (req, res) => {
  res.json({ message: "Men's Fashion API is running..." });
});

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors || [],
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});

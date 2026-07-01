import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

// Import product data directly from the React frontend TS file!
// Since we run this seeder script using tsx, it will resolve the TypeScript import perfectly.
import { products } from "../../frontend/src/data/products.ts";

dotenv.config();

connectDB();

const importData = async () => {
  try {
    // Clear existing DB collections
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Database cleared...");

    // Seed products
    const sampleProducts = products.map((product) => {
      return {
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
      };
    });

    await Product.insertMany(sampleProducts);

    console.log(`${sampleProducts.length} products seeded successfully!`);
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Data destroyed!");
    process.exit();
  } catch (error) {
    console.error(`Error with data destruction: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}

import Product from "../models/Product.js";
import cloudinary from "../config/cloudinaryConfig.js";


// @desc    Get all products (with search, filter, sorting, pagination)
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const { 
      search, 
      category, 
      priceMin, 
      priceMax, 
      sizes, 
      colors, 
      rating, 
      tags,
      sort 
    } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    // Category filter (supports comma-separated list or single value)
    if (category) {
      const categoriesArray = category.split(",");
      query.category = { $in: categoriesArray };
    }

    // Price filter
    if (priceMin || priceMax) {
      query.price = {};
      if (priceMin) query.price.$gte = Number(priceMin);
      if (priceMax) query.price.$lte = Number(priceMax);
    }

    // Sizes filter
    if (sizes) {
      const sizesArray = sizes.split(",");
      query.sizes = { $in: sizesArray };
    }

    // Colors filter
    if (colors) {
      const colorsArray = colors.split(",");
      query.colors = { $in: colorsArray };
    }

    // Rating filter
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    // Tags filter
    if (tags) {
      const tagsArray = tags.split(",");
      query.tags = { $in: tagsArray };
    }

    // Sorting setup
    let sortQuery = {};
    if (sort) {
      switch (sort) {
        case "price-asc":
          sortQuery = { price: 1 };
          break;
        case "price-desc":
          sortQuery = { price: -1 };
          break;
        case "rating":
          sortQuery = { rating: -1 };
          break;
        case "newest":
        default:
          sortQuery = { createdAt: -1 };
          break;
      }
    } else {
      sortQuery = { createdAt: -1 };
    }

    const products = await Product.find(query).sort(sortQuery);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id });

    if (product) {
      res.json(product);
    } else {
      // Try by MongoDB ObjectId as fallback
      const mongoProduct = await Product.findById(req.params.id);
      if (mongoProduct) {
        res.json(mongoProduct);
      } else {
        res.status(404).json({ message: "Product not found" });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const {
      id,
      name,
      category,
      price,
      originalPrice,
      images,
      sizes,
      colors,
      rating,
      reviewCount,
      description,
      tags,
      inStock,
    } = req.body;

    const productExists = await Product.findOne({ id });
    if (productExists) {
      return res.status(400).json({ message: "Product ID already exists" });
    }

    const product = await Product.create({
      id,
      name,
      category,
      price,
      originalPrice,
      images,
      sizes,
      colors,
      rating,
      reviewCount,
      description,
      tags,
      inStock,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id });

    if (product) {
      product.name = req.body.name || product.name;
      product.category = req.body.category || product.category;
      product.price = req.body.price !== undefined ? req.body.price : product.price;
      product.originalPrice = req.body.originalPrice !== undefined ? req.body.originalPrice : product.originalPrice;
      product.images = req.body.images || product.images;
      product.sizes = req.body.sizes || product.sizes;
      product.colors = req.body.colors || product.colors;
      product.rating = req.body.rating !== undefined ? req.body.rating : product.rating;
      product.reviewCount = req.body.reviewCount !== undefined ? req.body.reviewCount : product.reviewCount;
      product.description = req.body.description || product.description;
      product.tags = req.body.tags || product.tags;
      product.inStock = req.body.inStock !== undefined ? req.body.inStock : product.inStock;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id });

    if (product) {
      await Product.deleteOne({ id: req.params.id });
      res.json({ message: "Product removed" });
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload product image to Cloudinary
// @route   POST /api/products/upload
// @access  Private/Admin
export const uploadProductImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload an image file" });
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "moderno/products",
      },
      (error, result) => {
        if (error) {
          console.error("Cloudinary upload error:", error);
          return res.status(500).json({ message: "Cloudinary upload failed", error: error.message });
        }
        res.status(201).json({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );

    stream.end(req.file.buffer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


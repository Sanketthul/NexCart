import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";

dotenv.config();

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description:
      "Over-ear wireless headphones with active noise cancellation, 30-hour battery life, and deep bass sound.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Electronics",
    brand: "SoundMax",
    countInStock: 25,
  },
  {
    name: "Smart Watch Series 5",
    description:
      "Fitness tracking smartwatch with heart rate monitor, sleep tracking, and 7-day battery life.",
    price: 3999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    brand: "TimeTech",
    countInStock: 15,
  },
  {
    name: "Men's Running Shoes",
    description:
      "Lightweight breathable running shoes with cushioned sole, perfect for daily training.",
    price: 1799,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Footwear",
    brand: "SpeedRun",
    countInStock: 40,
  },
  {
    name: "Cotton Casual T-Shirt",
    description:
      "100% cotton breathable casual t-shirt available in multiple colors. Comfortable everyday wear.",
    price: 499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    category: "Clothing",
    brand: "UrbanWear",
    countInStock: 100,
  },
  {
    name: "Stainless Steel Water Bottle",
    description:
      "Insulated stainless steel water bottle, keeps drinks cold for 24 hours and hot for 12 hours. 1L capacity.",
    price: 699,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    category: "Home & Kitchen",
    brand: "HydroLife",
    countInStock: 60,
  },
  {
    name: "Backpack for Laptop",
    description:
      "Water resistant laptop backpack with multiple compartments, fits up to 15.6 inch laptops.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Accessories",
    brand: "TravelPro",
    countInStock: 35,
  },
  {
    name: "Wireless Mouse",
    description:
      "Ergonomic wireless mouse with adjustable DPI and silent click buttons. Works on any surface.",
    price: 599,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    category: "Electronics",
    brand: "ClickTech",
    countInStock: 50,
  },
  {
    name: "Yoga Mat",
    description:
      "Non-slip eco-friendly yoga mat, 6mm thick for extra comfort and joint protection.",
    price: 899,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    category: "Sports",
    brand: "FitLife",
    countInStock: 45,
  },
];

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
    });

    const testUser = await User.create({
      name: "Test User",
      email: "user@example.com",
      password: "user1234",
      role: "user",
    });

    const productsWithCreator = sampleProducts.map((p) => ({
      ...p,
      createdBy: adminUser._id,
    }));

    await Product.insertMany(productsWithCreator);

    console.log("✅ Sample data imported successfully!");
    console.log("--------------------------------------");
    console.log("Admin login -> email: admin@example.com | password: admin123");
    console.log("User login  -> email: user@example.com  | password: user1234");
    console.log("--------------------------------------");
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    console.log("🗑️  Data destroyed successfully!");
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

const runSeeder = async () => {
  await connectDB(); // Wait until MongoDB is connected

  if (process.argv[2] === "-d") {
    await destroyData();
  } else {
    await importData();
  }
};

runSeeder();

import { createProduct } from "./types";

// Sample product data
export const products = [
  createProduct(
    1,
    "Wireless Bluetooth Headphones",
    99.99,
    "Premium quality wireless headphones with noise cancellation and 30-hour battery life.",
    "/api/placeholder/400/400",
    "electronics"
  ),
  createProduct(
    2,
    "Smart Fitness Watch",
    199.99,
    "Track your fitness goals with this advanced smartwatch featuring heart rate monitor and GPS.",
    "/api/placeholder/400/400",
    "electronics"
  ),
  createProduct(
    3,
    "Organic Cotton T-Shirt",
    29.99,
    "Comfortable and sustainable organic cotton t-shirt available in multiple colors.",
    "/api/placeholder/400/400",
    "clothing"
  ),
  createProduct(
    4,
    "Leather Wallet",
    79.99,
    "Handcrafted genuine leather wallet with RFID blocking technology.",
    "/api/placeholder/400/400",
    "accessories"
  ),
  createProduct(
    5,
    "Stainless Steel Water Bottle",
    24.99,
    "Insulated stainless steel water bottle keeps drinks cold for 24 hours.",
    "/api/placeholder/400/400",
    "accessories"
  ),
  createProduct(
    6,
    "Wireless Charging Pad",
    39.99,
    "Fast wireless charging pad compatible with all Qi-enabled devices.",
    "/api/placeholder/400/400",
    "electronics"
  ),
  createProduct(
    7,
    "Running Shoes",
    129.99,
    "Professional running shoes with advanced cushioning and breathable material.",
    "/api/placeholder/400/400",
    "footwear"
  ),
  createProduct(
    8,
    "Coffee Maker",
    149.99,
    "Programmable coffee maker with built-in grinder and thermal carafe.",
    "/api/placeholder/400/400",
    "home"
  ),
  createProduct(
    9,
    "Bluetooth Speaker",
    59.99,
    "Portable Bluetooth speaker with 360-degree sound and 12-hour battery.",
    "/api/placeholder/400/400",
    "electronics"
  ),
  createProduct(
    10,
    "Yoga Mat",
    34.99,
    "Non-slip yoga mat with extra cushioning for comfortable practice.",
    "/api/placeholder/400/400",
    "fitness"
  ),
  createProduct(
    11,
    "Smartphone Case",
    19.99,
    "Durable protective case with wireless charging compatibility.",
    "/api/placeholder/400/400",
    "accessories"
  ),
  createProduct(
    12,
    "Desk Lamp",
    69.99,
    "LED desk lamp with adjustable brightness and USB charging port.",
    "/api/placeholder/400/400",
    "home"
  ),
];

export const categories = [
  { id: "all", name: "All Products" },
  { id: "electronics", name: "Electronics" },
  { id: "clothing", name: "Clothing" },
  { id: "accessories", name: "Accessories" },
  { id: "footwear", name: "Footwear" },
  { id: "home", name: "Home & Garden" },
  { id: "fitness", name: "Fitness" },
];

// import  connectDB  from "@/lib/db";
// import Product from "@/models/Product";

// export async function GET() {
//   await connectDB();
//   const products = await Product.find();
// await Product.deleteMany();
//  await Product.insertMany(
    
//   {
//     title: "Blue Sneakers",
//     description: "Stylish blue sneakers for everyday wear.",
//     price: 59.99,
//     category: "Footwear",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Red Dress",
//     description: "Elegant red dress for special occasions.",
//     price: 79.99,
//     category: "Clothing",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Wireless Headphones",
//     description: "High-quality wireless headphones with noise cancellation.",
//     price: 129.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Classic Leather Wallet",
//     description: "Premium leather wallet with multiple card slots.",
//     price: 34.99,
//     category: "Accessories",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Smart Watch",
//     description: "Modern smartwatch with fitness tracking and notifications.",
//     price: 149.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Cotton T-Shirt",
//     description: "Soft and comfortable cotton t-shirt for daily wear.",
//     price: 24.99,
//     category: "Clothing",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Running Shoes",
//     description: "Lightweight running shoes designed for comfort and performance.",
//     price: 89.99,
//     category: "Footwear",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Canvas Backpack",
//     description: "Durable everyday backpack with spacious compartments.",
//     price: 49.99,
//     category: "Bags",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Sunglasses",
//     description: "Stylish UV-protection sunglasses with a classic frame.",
//     price: 39.99,
//     category: "Accessories",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Bluetooth Speaker",
//     description: "Portable speaker with rich sound and long battery life.",
//     price: 69.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Denim Jacket",
//     description: "Classic denim jacket with a versatile casual style.",
//     price: 64.99,
//     category: "Clothing",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Ceramic Coffee Mug",
//     description: "Elegant ceramic mug perfect for coffee, tea, or hot chocolate.",
//     price: 14.99,
//     category: "Home & Kitchen",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Stainless Steel Water Bottle",
//     description: "Insulated water bottle that keeps drinks cold or hot for hours.",
//     price: 29.99,
//     category: "Home & Kitchen",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Wireless Mouse",
//     description: "Ergonomic wireless mouse with precise tracking.",
//     price: 27.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Mechanical Keyboard",
//     description: "Responsive mechanical keyboard designed for work and gaming.",
//     price: 99.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Hooded Sweatshirt",
//     description: "Warm fleece hoodie with a comfortable relaxed fit.",
//     price: 44.99,
//     category: "Clothing",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Leather Belt",
//     description: "Genuine leather belt with a durable metal buckle.",
//     price: 32.99,
//     category: "Accessories",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Casual Loafers",
//     description: "Comfortable loafers suitable for casual and semi-formal outfits.",
//     price: 74.99,
//     category: "Footwear",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Travel Duffel Bag",
//     description: "Spacious duffel bag designed for weekend trips and travel.",
//     price: 59.99,
//     category: "Bags",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Desk Lamp",
//     description: "Adjustable LED desk lamp with multiple brightness levels.",
//     price: 42.99,
//     category: "Home & Kitchen",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Smartphone Stand",
//     description: "Compact adjustable stand for phones and small tablets.",
//     price: 18.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Winter Beanie",
//     description: "Warm knitted beanie designed for cold weather comfort.",
//     price: 19.99,
//     category: "Accessories",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Floral Skirt",
//     description: "Lightweight floral skirt with a stylish flowing design.",
//     price: 54.99,
//     category: "Clothing",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Classic Analog Watch",
//     description: "Timeless analog watch with a minimalist dial.",
//     price: 89.99,
//     category: "Accessories",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Gaming Controller",
//     description: "Ergonomic wireless controller with responsive buttons.",
//     price: 59.99,
//     category: "Gaming",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Yoga Mat",
//     description: "Non-slip exercise mat designed for yoga and stretching.",
//     price: 31.99,
//     category: "Sports",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Fitness Resistance Bands",
//     description: "Set of resistance bands for strength and mobility workouts.",
//     price: 25.99,
//     category: "Sports",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Electric Toothbrush",
//     description: "Rechargeable electric toothbrush with multiple cleaning modes.",
//     price: 54.99,
//     category: "Personal Care",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Skincare Gift Set",
//     description: "A collection of everyday skincare essentials in a gift-ready package.",
//     price: 49.99,
//     category: "Beauty",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Scented Candle",
//     description: "Relaxing scented candle with a warm and inviting fragrance.",
//     price: 22.99,
//     category: "Home & Kitchen",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Throw Pillow",
//     description: "Decorative soft pillow that adds comfort and style to any room.",
//     price: 26.99,
//     category: "Home Decor",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Table Clock",
//     description: "Minimalist digital clock perfect for desks and bedside tables.",
//     price: 21.99,
//     category: "Home Decor",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Portable Power Bank",
//     description: "Compact power bank for charging smartphones while traveling.",
//     price: 39.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Laptop Sleeve",
//     description: "Protective padded sleeve for laptops and notebooks.",
//     price: 35.99,
//     category: "Bags",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Polarized Sports Sunglasses",
//     description: "Sporty polarized sunglasses designed for outdoor activities.",
//     price: 46.99,
//     category: "Accessories",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Formal Shirt",
//     description: "Smart button-down shirt suitable for office and formal occasions.",
//     price: 49.99,
//     category: "Clothing",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Chino Pants",
//     description: "Comfortable slim-fit chino pants for casual and smart outfits.",
//     price: 57.99,
//     category: "Clothing",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Hiking Boots",
//     description: "Durable waterproof hiking boots with strong outdoor traction.",
//     price: 109.99,
//     category: "Footwear",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Air Fryer",
//     description: "Compact air fryer for preparing crispy meals with less oil.",
//     price: 119.99,
//     category: "Home Appliances",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Electric Kettle",
//     description: "Fast-boiling electric kettle with automatic shut-off.",
//     price: 37.99,
//     category: "Home Appliances",
//     image: "https://picsum.photos/500/300",
//   },
//   {
//     title: "Mini Bluetooth Earbuds",
//     description: "Compact wireless earbuds with a charging case and clear audio.",
//     price: 79.99,
//     category: "Electronics",
//     image: "https://picsum.photos/500/300",
//   },

//  );
//  return Response.json({ message: "Database seeded successfully" });

//   return new Response(JSON.stringify(products), {
//     status: 200,
//     headers: {
//       "Content-Type": "application/json",
//     },
//   });
// }


import fs from "fs";
import path from "path";

import connectDB from "@/lib/db";
import Product from "@/models/Product";

const slugify = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");

const escapeSvgText = (value = "") =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&apos;");

const ensureImagesDirectory = () => {
  const imageDir = path.join(process.cwd(), "public", "images");
  if (!fs.existsSync(imageDir)) {
    fs.mkdirSync(imageDir, { recursive: true });
  }
  return imageDir;
};

const ensurePlaceholderImage = () => {
  const imageDir = ensureImagesDirectory();
  const placeholderPath = path.join(imageDir, "product-placeholder.svg");

  if (!fs.existsSync(placeholderPath)) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" role="img" aria-labelledby="title desc">
        <title id="title">Product placeholder</title>
        <desc id="desc">Placeholder product image</desc>
        <defs>
          <linearGradient id="bg" x1="0" x2="1">
            <stop offset="0%" stop-color="#eef2ff" />
            <stop offset="100%" stop-color="#dbeafe" />
          </linearGradient>
        </defs>
        <rect width="900" height="600" fill="url(#bg)"/>
        <rect x="120" y="90" width="660" height="420" rx="32" fill="#ffffff" opacity="0.9"/>
        <circle cx="300" cy="240" r="110" fill="#c7d2fe"/>
        <circle cx="600" cy="240" r="110" fill="#bfdbfe"/>
        <text x="450" y="390" text-anchor="middle" font-size="40" font-family="Arial, Helvetica, sans-serif" font-weight="700" fill="#1f2937">Product</text>
      </svg>
    `;

    fs.writeFileSync(placeholderPath, svg.trim(), "utf8");
  }

  return "/images/product-placeholder.svg";
};

const getImageExtension = (url, fallback = ".jpg") => {
  try {
    const parsed = new URL(url);
    const extension = path.extname(parsed.pathname).toLowerCase();

    if ([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"].includes(extension)) {
      return extension;
    }
  } catch (error) {
    return fallback;
  }

  return fallback;
};

const downloadProductImage = async (title, imageUrl, index = 0) => {
  if (!imageUrl || typeof imageUrl !== "string") {
    return ensurePlaceholderImage();
  }

  if (imageUrl.startsWith("/images/")) {
    return imageUrl;
  }

  const safeTitle = slugify(title || "product") || "product";
  const imageDir = ensureImagesDirectory();
  const extension = getImageExtension(imageUrl, ".jpg");
  const fileName = `${safeTitle}-${Date.now()}-${index || 1}`;
  const imagePath = path.join(imageDir, `${fileName}${extension}`);

  if (fs.existsSync(imagePath)) {
    return `/images/${path.basename(imagePath)}`;
  }

  try {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    fs.writeFileSync(imagePath, Buffer.from(arrayBuffer));
    return `/images/${path.basename(imagePath)}`;
  } catch (error) {
    console.error(`Image download failed for ${safeTitle}:`, error.message);
    return ensurePlaceholderImage();
  }
};

const normalizeSeedProducts = async (products) =>
  Promise.all(
    products.map(async (product, index) => {
      const normalizedTitle = product.title || "product";
      const sourceImage = product.image || "";
      const downloadedImage = await downloadProductImage(normalizedTitle, sourceImage, index);

      return {
        ...product,
        image: downloadedImage,
      };
    })
  );



const seedProducts = [
// just for demonstration, you can replace the following products with your own data
  // {
//     title: "Blue Sneakers",
//     description: "Stylish blue sneakers built for comfort and everyday wear.",
//     price: 59.99,
//     category: "Footwear",
//     image:
//       "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Red Dress",
//     description: "Elegant red dress made for celebrations and special occasions.",
//     price: 79.99,
//     category: "Clothing",
//     image:
//       "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Wireless Headphones",
//     description: "High-quality wireless headphones with deep sound and noise reduction.",
//     price: 129.99,
//     category: "Electronics",
//     image:
//       "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Classic Leather Wallet",
//     description: "Premium leather wallet with room for cards and cash.",
//     price: 34.99,
//     category: "Accessories",
//     image:
//       "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Smart Watch",
//     description: "Modern smartwatch with fitness tracking and notifications.",
//     price: 149.99,
//     category: "Electronics",
//     image:
//       "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Cotton T-Shirt",
//     description: "Soft cotton t-shirt designed for daily comfort.",
//     price: 24.99,
//     category: "Clothing",
//     image:
//       "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Running Shoes",
//     description: "Lightweight running shoes designed for speed and comfort.",
//     price: 89.99,
//     category: "Footwear",
//     image:
//       "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Canvas Backpack",
//     description: "Durable everyday backpack with roomy storage and rugged design.",
//     price: 49.99,
//     category: "Bags",
//     image:
//       "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Sunglasses",
//     description: "Stylish UV-protected sunglasses with a classic frame.",
//     price: 39.99,
//     category: "Accessories",
//     image:
//       "https://images.unsplash.com/photo-1577803947579-9f2c1d5d3d14?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Bluetooth Speaker",
//     description: "Portable speaker with rich sound and long battery life.",
//     price: 69.99,
//     category: "Electronics",
//     image:
//       "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Denim Jacket",
//     description: "Classic denim jacket with a timeless casual silhouette.",
//     price: 64.99,
//     category: "Clothing",
//     image:
//       "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Ceramic Coffee Mug",
//     description: "Elegant ceramic mug perfect for coffee, tea, or cocoa.",
//     price: 14.99,
//     category: "Home & Kitchen",
//     image:
//       "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Kids Puzzle Set",
//     description: "Educational puzzle set for improving focus and problem solving.",
//     price: 19.99,
//     category: "Toys",
//     image:
//       "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Anime Hoodie",
//     description: "Comfortable anime-inspired hoodie with a bold statement style.",
//     price: 59.99,
//     category: "Clothing",
//     image:
//       "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Travel Backpack",
//     description: "Spacious travel backpack built for short trips and everyday commuting.",
//     price: 69.99,
//     category: "Travel",
//     image:
//       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Portable Blender",
//     description: "Rechargeable blender for smoothies and quick healthy drinks.",
//     price: 49.99,
//     category: "Home Appliances",
//     image:
//       "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Gaming Headset",
//     description: "Immersive gaming headset with clear audio and comfort.",
//     price: 74.99,
//     category: "Gaming",
//     image:
//       "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Leather Hiking Backpack",
//     description: "Rugged leather hiking backpack for trails and outdoor adventures.",
//     price: 84.99,
//     category: "Bags",
//     image:
//       "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Kids Building Blocks",
//     description: "Colorful blocks made to spark creativity and creative play.",
//     price: 34.99,
//     category: "Toys",
//     image:
//       "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     title: "Desk Lamp",
//     description: "Adjustable desk lamp with a clean modern look and warm light.",
//     price: 42.99,
//     category: "Home Decor",
//     image:
//       "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
//   },
// {
//     title: "toys",
//     description: "Colorful blocks made to spark creativity and creative play.",
//     price: 42.99,
//     category: "Toys",
//     image:
//       "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
//   },

  // =========================
  // FOOTWEAR
  // =========================

  {
    title: "Hiking Boots",
    description: "Durable waterproof hiking boots with strong outdoor traction.",
    price: 109.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/hiking,boots",
  },
  {
    title: "Running Shoes",
    description: "Lightweight running shoes designed for comfort and performance.",
    price: 89.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/running,shoes",
  },
  {
    title: "Red Sneakers",
    description: "Stylish red sneakers built for comfort and everyday wear.",
    price: 59.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/red,sneakers",
  },
  {
    title: "Black Sneakers",
    description: "Classic black sneakers suitable for everyday casual outfits.",
    price: 64.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/black,sneakers",
  },
  {
    title: "White Sneakers",
    description: "Clean white sneakers with a modern casual design.",
    price: 69.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/white,sneakers",
  },
  {
    title: "Formal Shoes",
    description: "Elegant formal shoes perfect for office and special occasions.",
    price: 94.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/formal,shoes",
  },
  {
    title: "Casual Loafers",
    description: "Comfortable loafers suitable for casual and semi-formal outfits.",
    price: 74.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/loafers",
  },
  {
    title: "Winter Boots",
    description: "Warm winter boots designed for cold weather comfort.",
    price: 99.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/winter,boots",
  },
  {
    title: "Leather Boots",
    description: "Premium leather boots with a durable classic design.",
    price: 119.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/leather,boots",
  },
  {
    title: "Sports Shoes",
    description: "Lightweight sports shoes designed for active lifestyles.",
    price: 84.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/sports,shoes",
  },
  {
    title: "Sandals",
    description: "Comfortable sandals with a lightweight summer design.",
    price: 39.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/sandals",
  },
  {
    title: "Flip Flops",
    description: "Simple comfortable flip flops for casual everyday use.",
    price: 19.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/flip,flops",
  },
  {
    title: "Football Shoes",
    description: "Lightweight football shoes designed for grip and performance.",
    price: 89.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/football,shoes",
  },
  {
    title: "Tennis Shoes",
    description: "Comfortable tennis shoes designed for movement and stability.",
    price: 79.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/tennis,shoes",
  },
  {
    title: "Walking Shoes",
    description: "Comfortable walking shoes designed for everyday activities.",
    price: 69.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/walking,shoes",
  },
  {
    title: "Canvas Shoes",
    description: "Lightweight canvas shoes with a simple casual style.",
    price: 44.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/canvas,shoes",
  },
  {
    title: "Slip On Shoes",
    description: "Convenient slip-on shoes designed for everyday comfort.",
    price: 54.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/slip,on,shoes",
  },
  {
    title: "Kids Sneakers",
    description: "Comfortable colorful sneakers designed for active children.",
    price: 34.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/kids,sneakers",
  },
  {
    title: "Kids Sandals",
    description: "Lightweight sandals designed for comfortable children's wear.",
    price: 27.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/kids,sandals",
  },
  {
    title: "Trail Shoes",
    description: "Durable trail shoes designed for outdoor adventures.",
    price: 94.99,
    category: "Footwear",
    image: "https://loremflickr.com/900/600/trail,shoes",
  },

  // =========================
  // CLOTHING
  // =========================

  {
    title: "Red Dress",
    description: "Elegant red dress made for celebrations and special occasions.",
    price: 79.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/red,dress",
  },
  {
    title: "Party Dress",
    description: "Elegant party dress suitable for special occasions.",
    price: 89.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/party,dress",
  },
  {
    title: "Anime Dress",
    description: "Colorful anime-themed dress for fans of Japanese animation.",
    price: 49.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/anime,dress",
  },
  {
    title: "Cotton T-Shirt",
    description: "Soft cotton t-shirt designed for daily comfort.",
    price: 24.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/cotton,tshirt",
  },
  {
    title: "Black T-Shirt",
    description: "Comfortable black t-shirt with a simple everyday design.",
    price: 22.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/black,tshirt",
  },
  {
    title: "White T-Shirt",
    description: "Classic white t-shirt suitable for casual everyday outfits.",
    price: 21.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/white,tshirt",
  },
  {
    title: "Blue Jeans",
    description: "Classic blue jeans with a comfortable modern fit.",
    price: 59.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/blue,jeans",
  },
  {
    title: "Black Jeans",
    description: "Versatile black jeans suitable for casual everyday outfits.",
    price: 62.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/black,jeans",
  },
  {
    title: "Denim Jacket",
    description: "Classic denim jacket with a timeless casual silhouette.",
    price: 64.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/denim,jacket",
  },
  {
    title: "Leather Jacket",
    description: "Stylish leather jacket with a classic modern appearance.",
    price: 159.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/leather,jacket",
  },
  {
    title: "Winter Coat",
    description: "Warm winter coat designed to protect against cold weather.",
    price: 129.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/winter,coat",
  },
  {
    title: "Hooded Sweatshirt",
    description: "Warm fleece hoodie with a comfortable relaxed fit.",
    price: 44.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/hoodie",
  },
  {
    title: "Anime Hoodie",
    description: "Comfortable anime-inspired hoodie with a bold design.",
    price: 59.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/anime,hoodie",
  },
  {
    title: "Formal Shirt",
    description: "Smart button-down shirt suitable for office and formal occasions.",
    price: 49.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/formal,shirt",
  },
  {
    title: "Polo Shirt",
    description: "Classic polo shirt combining casual comfort with smart styling.",
    price: 39.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/polo,shirt",
  },
  {
    title: "Cargo Pants",
    description: "Durable cargo pants with multiple practical storage pockets.",
    price: 57.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/cargo,pants",
  },
  {
    title: "Chino Pants",
    description: "Comfortable slim-fit chino pants for casual smart outfits.",
    price: 57.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/chino,pants",
  },
  {
    title: "Sports Shorts",
    description: "Lightweight sports shorts designed for workouts and exercise.",
    price: 29.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/sports,shorts",
  },
  {
    title: "Summer Dress",
    description: "Lightweight summer dress with a stylish flowing design.",
    price: 54.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/summer,dress",
  },
  {
    title: "Floral Skirt",
    description: "Lightweight floral skirt with a stylish flowing design.",
    price: 54.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/floral,skirt",
  },
  {
    title: "Sweatpants",
    description: "Comfortable sweatpants perfect for relaxing and casual activities.",
    price: 39.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/sweatpants",
  },
  {
    title: "Kids T-Shirt",
    description: "Soft colorful t-shirt designed for children's everyday wear.",
    price: 19.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/kids,tshirt",
  },
  {
    title: "Kids Dress",
    description: "Cute comfortable dress designed for children.",
    price: 39.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/kids,dress",
  },
  {
    title: "Kids Jacket",
    description: "Warm kids jacket designed for comfortable outdoor activities.",
    price: 49.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/kids,jacket",
  },
  {
    title: "Formal Pants",
    description: "Smart formal pants designed for office and professional outfits.",
    price: 64.99,
    category: "Clothing",
    image: "https://loremflickr.com/900/600/formal,pants",
  },

  // =========================
  // ELECTRONICS
  // =========================

  {
    title: "Wireless Headphones",
    description: "High-quality wireless headphones with deep sound and noise reduction.",
    price: 129.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/wireless,headphones",
  },
  {
    title: "Mini Bluetooth Earbuds",
    description: "Compact wireless earbuds with a charging case and clear audio.",
    price: 79.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/bluetooth,earbuds",
  },
  {
    title: "Wireless Mouse",
    description: "Ergonomic wireless mouse with precise tracking.",
    price: 27.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/wireless,mouse",
  },
  {
    title: "Mechanical Keyboard",
    description: "Responsive mechanical keyboard designed for work and gaming.",
    price: 99.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/mechanical,keyboard",
  },
  {
    title: "Wireless Keyboard",
    description: "Slim wireless keyboard designed for comfortable everyday typing.",
    price: 49.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/wireless,keyboard",
  },
  {
    title: "Bluetooth Speaker",
    description: "Portable speaker with rich sound and long battery life.",
    price: 69.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/bluetooth,speaker",
  },
  {
    title: "Smart Watch",
    description: "Modern smartwatch with fitness tracking and notifications.",
    price: 149.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/smartwatch",
  },
  {
    title: "Smartphone",
    description: "Modern smartphone with a bright display and powerful performance.",
    price: 399.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/smartphone",
  },
  {
    title: "Tablet",
    description: "Portable tablet suitable for entertainment, study, and browsing.",
    price: 199.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/tablet",
  },
  {
    title: "Laptop",
    description: "Reliable laptop designed for work, study, and entertainment.",
    price: 699.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/laptop",
  },
  {
    title: "Laptop Stand",
    description: "Adjustable laptop stand designed for comfortable working.",
    price: 39.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/laptop,stand",
  },
  {
    title: "USB Hub",
    description: "Compact USB hub providing multiple ports for your devices.",
    price: 24.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/usb,hub",
  },
  {
    title: "Webcam",
    description: "HD webcam suitable for video calls, classes, and streaming.",
    price: 59.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/webcam",
  },
  {
    title: "Wireless Charger",
    description: "Convenient wireless charging pad for compatible smartphones.",
    price: 29.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/wireless,charger",
  },
  {
    title: "Phone Charger",
    description: "Fast phone charger suitable for everyday charging.",
    price: 19.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/phone,charger",
  },
  {
    title: "Power Bank",
    description: "Portable power bank for charging smartphones while traveling.",
    price: 39.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/power,bank",
  },
  {
    title: "USB Cable",
    description: "Durable charging and data cable for everyday devices.",
    price: 12.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/usb,cable",
  },
  {
    title: "Smart TV",
    description: "Large smart television with streaming and entertainment features.",
    price: 499.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/smart,tv",
  },
  {
    title: "Soundbar",
    description: "Compact soundbar delivering clear immersive television audio.",
    price: 149.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/soundbar",
  },
  {
    title: "Digital Camera",
    description: "Compact digital camera for capturing everyday memories.",
    price: 349.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/digital,camera",
  },
  {
    title: "Camera Tripod",
    description: "Adjustable tripod suitable for cameras and smartphones.",
    price: 34.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/camera,tripod",
  },
  {
    title: "Memory Card",
    description: "High-capacity memory card for cameras and digital devices.",
    price: 27.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/memory,card",
  },
  {
    title: "Portable SSD",
    description: "Fast portable SSD for storing and transferring important files.",
    price: 99.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/portable,ssd",
  },
  {
    title: "USB Flash Drive",
    description: "Compact USB flash drive for convenient file storage.",
    price: 16.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/usb,flash,drive",
  },
  {
    title: "Mini Projector",
    description: "Portable mini projector suitable for movies and presentations.",
    price: 179.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/mini,projector",
  },

  // =========================
  // GAMING
  // =========================

  {
    title: "Gaming Headset",
    description: "Immersive gaming headset with clear audio and comfort.",
    price: 74.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,headset",
  },
  {
    title: "Gaming Mouse",
    description: "Responsive gaming mouse with accurate tracking.",
    price: 44.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,mouse",
  },
  {
    title: "Gaming Keyboard",
    description: "RGB gaming keyboard with responsive keys.",
    price: 89.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,keyboard",
  },
  {
    title: "Gaming Chair",
    description: "Comfortable gaming chair with ergonomic back support.",
    price: 179.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,chair",
  },
  {
    title: "Gaming Monitor",
    description: "High-resolution monitor designed for smooth gaming.",
    price: 229.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,monitor",
  },
  {
    title: "Gaming Mouse Pad",
    description: "Large smooth mouse pad designed for accurate gaming control.",
    price: 24.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,mouse,pad",
  },
  {
    title: "Gaming Controller",
    description: "Ergonomic wireless controller with responsive buttons.",
    price: 59.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,controller",
  },
  {
    title: "VR Headset",
    description: "Immersive virtual reality headset for gaming and entertainment.",
    price: 299.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/vr,headset",
  },
  {
    title: "Gaming Desk",
    description: "Modern gaming desk with a spacious sturdy surface.",
    price: 149.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,desk",
  },
  {
    title: "Gaming Speakers",
    description: "Powerful desktop speakers designed for immersive gaming audio.",
    price: 79.99,
    category: "Gaming",
    image: "https://loremflickr.com/900/600/gaming,speakers",
  },

  // =========================
  // TOYS
  // =========================

  {
    title: "Toys for Kids",
    description: "Fun and educational toys for children of all ages.",
    price: 29.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/kids,toys",
  },
  {
    title: "Anime Figure",
    description: "Collectible anime figure for fans of Japanese animation.",
    price: 19.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/anime,figure",
  },
  {
    title: "Anime Action Figure",
    description: "Detailed collectible action figure inspired by anime characters.",
    price: 34.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/anime,action,figure",
  },
  {
    title: "Kids Building Blocks",
    description: "Colorful blocks designed to spark creativity and learning.",
    price: 34.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/building,blocks",
  },
  {
    title: "Toy Car",
    description: "Colorful toy car designed for fun imaginative play.",
    price: 17.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/toy,car",
  },
  {
    title: "Remote Control Car",
    description: "Fun remote control car designed for exciting play.",
    price: 49.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/remote,control,car",
  },
  {
    title: "Toy Train",
    description: "Fun toy train set designed to encourage creative play.",
    price: 29.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/toy,train",
  },
  {
    title: "Toy Robot",
    description: "Interactive toy robot designed for entertaining children.",
    price: 39.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/toy,robot",
  },
  {
    title: "Doll House",
    description: "Colorful doll house designed for imaginative children's play.",
    price: 79.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/doll,house",
  },
  {
    title: "Toy Kitchen Set",
    description: "Creative toy kitchen set designed for imaginative role play.",
    price: 54.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/toy,kitchen",
  },
  {
    title: "Teddy Bear",
    description: "Soft cuddly teddy bear perfect for children and gifting.",
    price: 24.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/teddy,bear",
  },
  {
    title: "Toy Dinosaur",
    description: "Colorful dinosaur toy designed for imaginative adventures.",
    price: 21.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/toy,dinosaur",
  },
  {
    title: "Puzzle Game",
    description: "Challenging puzzle game designed to improve focus and problem solving.",
    price: 18.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/puzzle,game",
  },
  {
    title: "Art Supply Kit",
    description: "Creative art supply kit for drawing and painting.",
    price: 39.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/art,supplies",
  },
  {
    title: "Toy Airplane",
    description: "Colorful toy airplane designed for imaginative play.",
    price: 22.99,
    category: "Toys",
    image: "https://loremflickr.com/900/600/toy,airplane",
  },

  // =========================
  // BAGS
  // =========================

  {
    title: "Canvas Backpack",
    description: "Durable everyday backpack with roomy storage.",
    price: 49.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/canvas,backpack",
  },
  {
    title: "Travel Backpack",
    description: "Spacious travel backpack built for trips and commuting.",
    price: 69.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/travel,backpack",
  },
  {
    title: "Leather Backpack",
    description: "Premium leather backpack with a stylish classic design.",
    price: 109.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/leather,backpack",
  },
  {
    title: "Laptop Bag",
    description: "Protective laptop bag with compartments for accessories.",
    price: 69.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/laptop,bag",
  },
  {
    title: "School Backpack",
    description: "Spacious school backpack designed for books and essentials.",
    price: 44.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/school,backpack",
  },
  {
    title: "Gym Bag",
    description: "Practical gym bag with space for workout essentials.",
    price: 42.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/gym,bag",
  },
  {
    title: "Leather Handbag",
    description: "Elegant leather handbag with practical everyday storage.",
    price: 99.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/leather,handbag",
  },
  {
    title: "Shoulder Bag",
    description: "Stylish shoulder bag suitable for everyday use.",
    price: 54.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/shoulder,bag",
  },
  {
    title: "Crossbody Bag",
    description: "Compact crossbody bag for convenient everyday carrying.",
    price: 39.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/crossbody,bag",
  },
  {
    title: "Travel Duffel Bag",
    description: "Spacious duffel bag designed for weekend trips.",
    price: 59.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/duffel,bag",
  },
  {
    title: "Mini Backpack",
    description: "Compact backpack perfect for casual outings.",
    price: 34.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/mini,backpack",
  },
  {
    title: "Camera Bag",
    description: "Protective camera bag with organized storage compartments.",
    price: 59.99,
    category: "Bags",
    image: "https://loremflickr.com/900/600/camera,bag",
  },

  // =========================
  // HOME & KITCHEN
  // =========================

  {
    title: "Ceramic Coffee Mug",
    description: "Elegant ceramic mug perfect for coffee, tea, or cocoa.",
    price: 14.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/coffee,mug",
  },
  {
    title: "Stainless Steel Water Bottle",
    description: "Insulated bottle that keeps drinks cold or hot for hours.",
    price: 29.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/water,bottle",
  },
  {
    title: "Kitchen Knife Set",
    description: "Sharp kitchen knife set designed for everyday cooking.",
    price: 59.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/kitchen,knives",
  },
  {
    title: "Dinner Plate Set",
    description: "Elegant dinner plate set suitable for everyday meals.",
    price: 39.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/dinner,plates",
  },
  {
    title: "Glass Cup Set",
    description: "Modern glass cup set suitable for drinks and entertaining.",
    price: 24.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/glass,cups",
  },
  {
    title: "Cooking Pan",
    description: "Durable non-stick cooking pan for everyday meals.",
    price: 44.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/cooking,pan",
  },
  {
    title: "Saucepan",
    description: "Compact saucepan suitable for sauces and small meals.",
    price: 34.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/saucepan",
  },
  {
    title: "Cutting Board",
    description: "Durable cutting board designed for food preparation.",
    price: 19.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/cutting,board",
  },
  {
    title: "Food Container Set",
    description: "Reusable containers for organizing and storing food.",
    price: 29.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/food,containers",
  },
  {
    title: "Lunch Box",
    description: "Leak-resistant lunch box designed for school and work.",
    price: 24.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/lunch,box",
  },
  {
    title: "Thermal Flask",
    description: "Insulated flask designed to keep drinks hot or cold.",
    price: 34.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/thermal,flask",
  },
  {
    title: "Tea Set",
    description: "Elegant tea set suitable for serving guests at home.",
    price: 44.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/tea,set",
  },
  {
    title: "Spice Rack",
    description: "Organized spice rack designed to keep kitchen seasonings accessible.",
    price: 29.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/spice,rack",
  },
  {
    title: "Kitchen Towel Set",
    description: "Absorbent kitchen towels designed for everyday cleaning.",
    price: 17.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/kitchen,towels",
  },
  {
    title: "Bath Towel",
    description: "Soft absorbent bath towel designed for everyday comfort.",
    price: 24.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/bath,towel",
  },

  // =========================
  // HOME APPLIANCES
  // =========================

  {
    title: "Air Fryer",
    description: "Compact air fryer for preparing crispy meals with less oil.",
    price: 119.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/air,fryer",
  },
  {
    title: "Electric Kettle",
    description: "Fast-boiling electric kettle with automatic shut-off.",
    price: 37.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/electric,kettle",
  },
  {
    title: "Toaster",
    description: "Compact toaster designed for quick convenient breakfasts.",
    price: 39.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/toaster",
  },
  {
    title: "Microwave Oven",
    description: "Compact microwave oven for fast convenient cooking.",
    price: 139.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/microwave,oven",
  },
  {
    title: "Rice Cooker",
    description: "Automatic rice cooker designed for simple everyday cooking.",
    price: 64.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/rice,cooker",
  },
  {
    title: "Coffee Maker",
    description: "Easy-to-use coffee maker for fresh coffee at home.",
    price: 89.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/coffee,maker",
  },
  {
    title: "Hand Mixer",
    description: "Powerful hand mixer suitable for baking and food preparation.",
    price: 49.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/hand,mixer",
  },
  {
    title: "Food Processor",
    description: "Versatile food processor for chopping slicing and mixing.",
    price: 109.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/food,processor",
  },
  {
    title: "Electric Grill",
    description: "Compact electric grill suitable for convenient indoor cooking.",
    price: 99.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/electric,grill",
  },
  {
    title: "Juicer",
    description: "Powerful juicer for preparing fresh fruit and vegetable drinks.",
    price: 79.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/juicer",
  },
  {
    title: "Vacuum Cleaner",
    description: "Powerful vacuum cleaner designed for efficient home cleaning.",
    price: 149.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/vacuum,cleaner",
  },
  {
    title: "Robot Vacuum",
    description: "Smart robot vacuum designed to simplify floor cleaning.",
    price: 249.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/robot,vacuum",
  },
  {
    title: "Electric Fan",
    description: "Quiet electric fan designed to provide comfortable airflow.",
    price: 69.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/electric,fan",
  },
  {
    title: "Room Heater",
    description: "Compact room heater designed for comfortable indoor warmth.",
    price: 99.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/room,heater",
  },
  {
    title: "Air Purifier",
    description: "Modern air purifier designed to improve indoor air quality.",
    price: 159.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/air,purifier",
  },

  // =========================
  // HOME DECOR
  // =========================

  {
    title: "Desk Lamp",
    description: "Adjustable desk lamp with a clean modern look and warm light.",
    price: 42.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/desk,lamp",
  },
  {
    title: "Wall Clock",
    description: "Modern wall clock with a simple minimalist design.",
    price: 29.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/wall,clock",
  },
  {
    title: "Decorative Vase",
    description: "Elegant decorative vase designed to enhance home interiors.",
    price: 34.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/decorative,vase",
  },
  {
    title: "Artificial Plant",
    description: "Low-maintenance artificial plant for stylish indoor decoration.",
    price: 29.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/artificial,plant",
  },
  {
    title: "Wall Painting",
    description: "Stylish decorative wall painting for modern interiors.",
    price: 59.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/wall,painting",
  },
  {
    title: "Decorative Mirror",
    description: "Modern decorative mirror designed for bedrooms and living spaces.",
    price: 69.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/decorative,mirror",
  },
  {
    title: "Floor Lamp",
    description: "Elegant floor lamp providing warm comfortable lighting.",
    price: 89.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/floor,lamp",
  },
  {
    title: "Curtains",
    description: "Stylish curtains designed to add privacy and elegance.",
    price: 49.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/curtains",
  },
  {
    title: "Throw Pillow",
    description: "Decorative soft pillow that adds comfort and style.",
    price: 26.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/throw,pillow",
  },
  {
    title: "Decorative Cushion",
    description: "Soft decorative cushion designed to add comfort and style.",
    price: 22.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/decorative,cushion",
  },
  {
    title: "Photo Frame",
    description: "Elegant photo frame designed to display favorite memories.",
    price: 19.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/photo,frame",
  },
  {
    title: "Wall Shelf",
    description: "Modern wall shelf designed for books plants and decorations.",
    price: 39.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/wall,shelf",
  },
  {
    title: "Bedroom Rug",
    description: "Soft bedroom rug designed to add comfort and warmth.",
    price: 69.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/bedroom,rug",
  },
  {
    title: "Living Room Rug",
    description: "Large decorative rug designed for comfortable living spaces.",
    price: 119.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/living,room,rug",
  },
  {
    title: "Table Decoration",
    description: "Elegant table decoration designed for modern home interiors.",
    price: 32.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/table,decoration",
  },

  // =========================
  // SPORTS
  // =========================

  {
    title: "Yoga Mat",
    description: "Non-slip exercise mat designed for yoga and stretching.",
    price: 31.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/yoga,mat",
  },
  {
    title: "Resistance Bands",
    description: "Set of resistance bands for strength and mobility workouts.",
    price: 25.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/resistance,bands",
  },
  {
    title: "Dumbbell Set",
    description: "Compact dumbbell set for strength training at home.",
    price: 79.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/dumbbells",
  },
  {
    title: "Jump Rope",
    description: "Lightweight jump rope designed for cardio and fitness.",
    price: 14.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/jump,rope",
  },
  {
    title: "Exercise Ball",
    description: "Durable exercise ball suitable for workouts and stretching.",
    price: 29.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/exercise,ball",
  },
  {
    title: "Boxing Gloves",
    description: "Comfortable boxing gloves designed for training.",
    price: 49.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/boxing,gloves",
  },
  {
    title: "Football",
    description: "Durable football designed for training and recreational games.",
    price: 24.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/football",
  },
  {
    title: "Basketball",
    description: "Quality basketball suitable for indoor and outdoor play.",
    price: 32.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/basketball",
  },
  {
    title: "Tennis Racket",
    description: "Lightweight tennis racket designed for comfortable handling.",
    price: 59.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/tennis,racket",
  },
  {
    title: "Badminton Racket",
    description: "Lightweight badminton racket designed for speed and control.",
    price: 39.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/badminton,racket",
  },
  {
    title: "Cricket Bat",
    description: "Strong cricket bat designed for practice and matches.",
    price: 79.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/cricket,bat",
  },
  {
    title: "Cricket Ball",
    description: "Durable cricket ball suitable for training and recreational play.",
    price: 14.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/cricket,ball",
  },
  {
    title: "Cycling Helmet",
    description: "Protective cycling helmet designed for comfortable outdoor rides.",
    price: 59.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/cycling,helmet",
  },
  {
    title: "Sports Water Bottle",
    description: "Reusable water bottle designed for workouts and outdoor activities.",
    price: 22.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/sports,water,bottle",
  },
  {
    title: "Sports Backpack",
    description: "Durable sports backpack with room for workout essentials.",
    price: 44.99,
    category: "Sports",
    image: "https://loremflickr.com/900/600/sports,backpack",
  },

  // =========================
  // BEAUTY
  // =========================

  {
    title: "Skincare Gift Set",
    description: "Collection of everyday skincare essentials in a gift-ready package.",
    price: 49.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/skincare,set",
  },
  {
    title: "Makeup Brush Set",
    description: "Complete makeup brush set for smooth precise application.",
    price: 29.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/makeup,brushes",
  },
  {
    title: "Lipstick Set",
    description: "Colorful lipstick set with shades for different occasions.",
    price: 34.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/lipstick",
  },
  {
    title: "Face Cream",
    description: "Lightweight face cream designed for everyday skincare.",
    price: 24.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/face,cream",
  },
  {
    title: "Face Wash",
    description: "Gentle face wash designed for a fresh daily skincare routine.",
    price: 19.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/face,wash",
  },
  {
    title: "Perfume",
    description: "Elegant fragrance suitable for everyday wear and occasions.",
    price: 69.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/perfume",
  },
  {
    title: "Body Lotion",
    description: "Moisturizing body lotion designed for smooth soft skin.",
    price: 22.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/body,lotion",
  },
  {
    title: "Makeup Mirror",
    description: "Stylish makeup mirror designed for clear convenient grooming.",
    price: 39.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/makeup,mirror",
  },
  {
    title: "Nail Care Set",
    description: "Complete nail care set for convenient personal grooming.",
    price: 24.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/nail,care",
  },
  {
    title: "Hair Care Set",
    description: "Complete hair care set designed for everyday hair maintenance.",
    price: 44.99,
    category: "Beauty",
    image: "https://loremflickr.com/900/600/hair,care",
  },

  // =========================
  // PERSONAL CARE
  // =========================

  {
    title: "Electric Toothbrush",
    description: "Rechargeable electric toothbrush with multiple cleaning modes.",
    price: 54.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/electric,toothbrush",
  },
  {
    title: "Hair Dryer",
    description: "Powerful hair dryer with multiple heat and speed settings.",
    price: 54.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/hair,dryer",
  },
  {
    title: "Hair Straightener",
    description: "Ceramic hair straightener designed for smooth styling.",
    price: 59.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/hair,straightener",
  },
  {
    title: "Electric Shaver",
    description: "Rechargeable electric shaver designed for comfortable grooming.",
    price: 74.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/electric,shaver",
  },
  {
    title: "Hair Brush",
    description: "Comfortable hair brush designed for smooth everyday styling.",
    price: 14.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/hair,brush",
  },
  {
    title: "Hand Wash",
    description: "Gentle hand wash suitable for everyday household use.",
    price: 12.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/hand,wash",
  },
  {
    title: "Toothpaste Set",
    description: "Everyday toothpaste set designed for fresh oral care.",
    price: 16.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/toothpaste",
  },
  {
    title: "Bath Gift Set",
    description: "Relaxing bath gift set with personal care essentials.",
    price: 39.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/bath,set",
  },

  // =========================
  // TRAVEL
  // =========================

  {
    title: "Travel Organizer",
    description: "Compact travel organizer for keeping important items organized.",
    price: 27.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/travel,organizer",
  },
  {
    title: "Travel Pillow",
    description: "Comfortable travel pillow designed for long journeys.",
    price: 24.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/travel,pillow",
  },
  {
    title: "Passport Holder",
    description: "Stylish passport holder designed for organized travel.",
    price: 24.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/passport,holder",
  },
  {
    title: "Travel Adapter",
    description: "Universal travel adapter for charging devices around the world.",
    price: 32.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/travel,adapter",
  },
  {
    title: "Travel Umbrella",
    description: "Compact folding umbrella designed for convenient travel.",
    price: 22.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/travel,umbrella",
  },
  {
    title: "Camping Tent",
    description: "Lightweight camping tent designed for outdoor adventures.",
    price: 129.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/camping,tent",
  },
  {
    title: "Camping Lantern",
    description: "Portable LED lantern providing bright light for camping.",
    price: 29.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/camping,lantern",
  },
  {
    title: "Sleeping Bag",
    description: "Warm sleeping bag designed for comfortable outdoor camping.",
    price: 69.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/sleeping,bag",
  },
  {
    title: "Camping Chair",
    description: "Foldable camping chair designed for comfortable outdoor seating.",
    price: 49.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/camping,chair",
  },
  {
    title: "Picnic Mat",
    description: "Foldable picnic mat designed for outdoor trips and relaxation.",
    price: 34.99,
    category: "Travel",
    image: "https://loremflickr.com/900/600/picnic,mat",
  },

  // =========================
  // ACCESSORIES
  // =========================

  {
    title: "Classic Leather Wallet",
    description: "Premium leather wallet with room for cards and cash.",
    price: 34.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/leather,wallet",
  },
  {
    title: "Leather Belt",
    description: "Genuine leather belt with a durable metal buckle.",
    price: 32.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/leather,belt",
  },
  {
    title: "Sunglasses",
    description: "Stylish UV-protected sunglasses with a classic frame.",
    price: 39.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/sunglasses",
  },
  {
    title: "Polarized Sports Sunglasses",
    description: "Sporty polarized sunglasses designed for outdoor activities.",
    price: 46.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/sports,sunglasses",
  },
  {
    title: "Winter Beanie",
    description: "Warm knitted beanie designed for cold weather comfort.",
    price: 19.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/winter,beanie",
  },
  {
    title: "Baseball Cap",
    description: "Classic adjustable baseball cap for casual everyday wear.",
    price: 19.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/baseball,cap",
  },
  {
    title: "Leather Gloves",
    description: "Premium leather gloves designed for warmth and style.",
    price: 44.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/leather,gloves",
  },
  {
    title: "Winter Scarf",
    description: "Soft warm scarf designed for comfortable winter wear.",
    price: 24.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/winter,scarf",
  },
  {
    title: "Classic Analog Watch",
    description: "Timeless analog watch with a minimalist dial.",
    price: 89.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/analog,watch",
  },
  {
    title: "Travel Wallet",
    description: "Compact travel wallet designed to organize cards and documents.",
    price: 29.99,
    category: "Accessories",
    image: "https://loremflickr.com/900/600/travel,wallet",
  },

  // =========================
  // MORE PRODUCTS
  // =========================

  {
    title: "Smart Doorbell",
    description: "Modern smart doorbell designed for convenient home monitoring.",
    price: 89.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/smart,doorbell",
  },
  {
    title: "Security Camera",
    description: "Indoor security camera designed for convenient home monitoring.",
    price: 79.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/security,camera",
  },
  {
    title: "Smart Plug",
    description: "Compact smart plug for convenient control of household devices.",
    price: 19.99,
    category: "Electronics",
    image: "https://loremflickr.com/900/600/smart,plug",
  },
  {
    title: "Smart LED Bulb",
    description: "Smart LED bulb with adjustable brightness and colors.",
    price: 24.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/smart,led,bulb",
  },
  {
    title: "Digital Thermometer",
    description: "Easy-to-read digital thermometer for household use.",
    price: 14.99,
    category: "Personal Care",
    image: "https://loremflickr.com/900/600/digital,thermometer",
  },
  {
    title: "Desk Organizer",
    description: "Compact desk organizer for keeping stationery tidy.",
    price: 24.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/desk,organizer",
  },
  {
    title: "Office Chair",
    description: "Ergonomic office chair designed for comfortable long-term sitting.",
    price: 159.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/office,chair",
  },
  {
    title: "Study Table",
    description: "Simple study table with a spacious work surface.",
    price: 129.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/study,table",
  },
  {
    title: "Bookshelf",
    description: "Modern bookshelf designed for books decor and storage.",
    price: 119.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/bookshelf",
  },
  {
    title: "Storage Cabinet",
    description: "Practical storage cabinet for organizing household items.",
    price: 139.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/storage,cabinet",
  },
  {
    title: "Bedside Table",
    description: "Compact bedside table with a modern minimalist design.",
    price: 79.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/bedside,table",
  },
  {
    title: "Laundry Basket",
    description: "Spacious laundry basket designed for convenient household storage.",
    price: 34.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/laundry,basket",
  },
  {
    title: "Iron Box",
    description: "Powerful electric iron designed for smooth wrinkle-free clothing.",
    price: 44.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/electric,iron",
  },
  {
    title: "Shoe Rack",
    description: "Compact shoe rack designed to keep footwear organized.",
    price: 59.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/shoe,rack",
  },
  {
    title: "Clothes Hanger Set",
    description: "Durable clothes hangers designed to organize wardrobes.",
    price: 19.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/clothes,hangers",
  },
  {
    title: "Coffee Beans",
    description: "Aromatic coffee beans suitable for fresh homemade coffee.",
    price: 24.99,
    category: "Home & Kitchen",
    image: "https://loremflickr.com/900/600/coffee,beans",
  },
  {
    title: "Mini Refrigerator",
    description: "Compact refrigerator suitable for bedrooms offices and small spaces.",
    price: 249.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/mini,refrigerator",
  },
  {
    title: "Electric Cooker",
    description: "Compact electric cooker designed for quick everyday meals.",
    price: 79.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/electric,cooker",
  },
  {
    title: "Steam Iron",
    description: "Steam iron designed to remove wrinkles quickly and efficiently.",
    price: 59.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/steam,iron",
  },
  {
    title: "Portable Fan",
    description: "Compact rechargeable fan designed for personal cooling.",
    price: 29.99,
    category: "Home Appliances",
    image: "https://loremflickr.com/900/600/portable,fan",
  },
  {
    title: "LED Night Light",
    description: "Soft LED night light suitable for bedrooms and children's rooms.",
    price: 14.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/night,light",
  },
  {
    title: "Decorative Candle",
    description: "Relaxing decorative candle with a warm inviting fragrance.",
    price: 22.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/decorative,candle",
  },
  {
    title: "Cushion Cover Set",
    description: "Stylish cushion covers designed to refresh home interiors.",
    price: 24.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/cushion,covers",
  },
  {
    title: "Wall Decoration",
    description: "Creative wall decoration designed to enhance living spaces.",
    price: 44.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/wall,decoration",
  },
  {
    title: "Floor Mat",
    description: "Soft durable floor mat suitable for bedrooms and living spaces.",
    price: 29.99,
    category: "Home Decor",
    image: "https://loremflickr.com/900/600/floor,mat",
  },


];

export async function GET() {
  try {
    await connectDB();
    const normalizedProducts = normalizeSeedProducts(seedProducts);
    await Product.deleteMany({});
    await Product.insertMany(normalizedProducts);

    const products = await Product.find();

    return Response.json({
      message: "Database seeded successfully",
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Seed error:", error);

    return Response.json(
      {
        message: "Failed to seed database",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

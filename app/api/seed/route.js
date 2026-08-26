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


import connectDB from "@/lib/db";
import Product from "@/models/Product";

const buildProductImageUrl = (title) => {
  const productName = (title || "Product").trim() || "Product";
  const safeName = productName
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#4F46E5"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
      </defs>
      <rect width="900" height="600" fill="url(#g)"/>
      <rect x="60" y="70" width="780" height="460" rx="28" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)"/>
      <circle cx="450" cy="250" r="120" fill="rgba(255,255,255,0.12)"/>
      <text x="450" y="310" text-anchor="middle" fill="#FFFFFF" font-size="38" font-family="Arial, sans-serif" font-weight="700">${safeName}</text>
      <text x="450" y="365" text-anchor="middle" fill="#E2E8F0" font-size="20" font-family="Arial, sans-serif">Product Image</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const normalizeSeedProducts = (products) =>
  products.map((product) => ({
    ...product,
    title: product.title || product.category || "Product",
    image: buildProductImageUrl(product.title || product.category || "product"),
  }));



const productCatalog = [
  {
    category: "Footwear",
    titles: [
      "Hiking Boots",
      "Running Shoes",
      "Red Sneakers",
      "Black Sneakers",
      "White Sneakers",
      "Formal Shoes",
      "Casual Loafers",
      "Winter Boots",
      "Leather Boots",
      "Sports Shoes",
      "Sandals",
      "Flip Flops",
      "Football Shoes",
      "Tennis Shoes",
      "Walking Shoes",
      "Canvas Shoes",
      "Slip On Shoes",
      "Kids Sneakers",
      "Kids Sandals",
      "Trail Shoes"
    ]
  },
  {
    category: "Clothing",
    titles: [
      "Classic Denim Jacket",
      "Cotton T Shirt",
      "Premium Hoodie",
      "Business Shirt",
      "Floral Dress",
      "Casual Blazer",
      "Running Jacket",
      "Formal Trouser",
      "Soft Knit Sweater",
      "Cotton Polo",
      "Leather Belt",
      "Urban Cap",
      "Wool Scarf",
      "Lightweight Windbreaker",
      "Classic Chino",
      "Linen Shirt",
      "Winter Coat",
      "Classic Tee",
      "Travel Hoodie",
      "Stretch Joggers"
    ]
  },
  {
    category: "Electronics",
    titles: [
      "Wireless Headphones",
      "Bluetooth Speaker",
      "Smart Watch",
      "Portable Power Bank",
      "Mechanical Keyboard",
      "Wireless Mouse",
      "Mini Bluetooth Earbuds",
      "Gaming Controller",
      "Digital Camera",
      "Smartphone Stand",
      "Tablet Sleeve",
      "USB C Hub",
      "Fitness Band",
      "Laptop Cooling Pad",
      "Compact Projector",
      "Security Camera",
      "Smart Plug",
      "LED Desk Lamp",
      "Noise Cancelling Earbuds",
      "Portable SSD"
    ]
  },
  {
    category: "Accessories",
    titles: [
      "Classic Leather Wallet",
      "Sunglasses",
      "Travel Backpack",
      "Canvas Backpack",
      "Office Backpack",
      "Leather Gloves",
      "Travel Wallet",
      "Analogue Watch",
      "Minimalist Ring",
      "Crossbody Bag",
      "Satin Scarf",
      "Weekend Duffle",
      "Laptop Sleeve",
      "Phone Case",
      "Leather Strap",
      "Fashion Sunglasses",
      "Travel Mug",
      "Belt Buckle",
      "Round Sunglasses",
      "Compact Tote"
    ]
  },
  {
    category: "Home & Kitchen",
    titles: [
      "Ceramic Coffee Mug",
      "Electric Kettle",
      "Air Fryer",
      "Stainless Water Bottle",
      "Kitchen Knife Set",
      "Bamboo Cutting Board",
      "Portable Blender",
      "Coffee Grinder",
      "Insulated Lunch Box",
      "Dinner Plate Set",
      "Electric Toaster",
      "Mixing Bowl Set",
      "Tea Infuser",
      "Food Storage Jar",
      "Cookware Set",
      "Hand Blender",
      "Silicone Spatula",
      "Glass Food Container",
      "Apron Set",
      "Soup Pot"
    ]
  },
  {
    category: "Beauty",
    titles: [
      "Hydrating Face Serum",
      "Rosemary Shampoo",
      "Vitamin C Cream",
      "Body Lotion",
      "Face Wash",
      "Spa Gift Box",
      "Essential Oil Set",
      "Lip Care Duo",
      "Nourishing Mask",
      "Hair Dryer",
      "Beauty Blender",
      "Perfume Spray",
      "Moisturizer Pack",
      "Vitamin E Oil",
      "Skin Care Kit",
      "Scented Candle Set",
      "Bath Salt Pack",
      "Hand Cream Trio",
      "Makeup Brush Set",
      "Night Repair Cream"
    ]
  },
  {
    category: "Sports",
    titles: [
      "Yoga Mat",
      "Resistance Bands",
      "Gym Ball",
      "Training Dumbbells",
      "Skipping Rope",
      "Fitness Bench",
      "Cycling Gloves",
      "Sprint Bottle",
      "Treadmill Mat",
      "Compression Socks",
      "Kettlebell Set",
      "Foam Roller",
      "Exercise Bike",
      "Jump Rope",
      "Fitness Tracker",
      "Core Trainer",
      "Stretch Strap",
      "Mountain Bottle",
      "Balance Board",
      "Recovery Foam"
    ]
  },
  {
    category: "Toys",
    titles: [
      "Kids Building Blocks",
      "Puzzle Set",
      "Mini Robot Toy",
      "Music Learning Toy",
      "Remote Car",
      "Plush Bear",
      "Dollhouse Set",
      "Art Colour Kit",
      "Board Game Set",
      "Learning Cubes",
      "Stacking Rings",
      "Puzzle Board",
      "Treasure Hunt Kit",
      "Junior Telescope",
      "Magnetic Tiles",
      "Stuffed Dragon",
      "Building Bricks",
      "Toy Train Set",
      "Story Book Box",
      "Play Mat"
    ]
  }
];

const seedProducts = productCatalog.flatMap(({ category, titles }) =>
  titles.map((title, index) => ({
    title,
    description: `${title} is designed for comfort, style, and everyday use.`,
    price: Number((29 + index * 7 + titles.length / 3).toFixed(2)),
    category,
  }))
);

while (seedProducts.length < 300) {
  seedProducts.push({
    title: `Product ${seedProducts.length + 1}`,
    description: `Premium product ${seedProducts.length + 1} made for daily convenience.`,
    price: Number((19 + seedProducts.length * 1.5).toFixed(2)),
    category: "General",
  });
}

const normalizedProducts = normalizeSeedProducts(seedProducts);

export { normalizedProducts };

export async function GET() {
  try {
    await connectDB();
    const normalizedProducts = await normalizeSeedProducts(seedProducts);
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

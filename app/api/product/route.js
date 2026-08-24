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

const buildProductImageUrl = async (title, imageUrl, index = 0) => {
  const imageDir = ensureImagesDirectory();
  const placeholderPath = path.join(imageDir, "product-placeholder.svg");

  if (!fs.existsSync(placeholderPath)) {
    ensurePlaceholderImage();
  }

  if (!imageUrl || typeof imageUrl !== "string") {
    return ensurePlaceholderImage();
  }

  if (imageUrl.startsWith("/images/")) {
    return imageUrl;
  }

  return downloadProductImage(title, imageUrl, index);
};

export async function GET() {
  await connectDB();
  const products = await Product.find();

  const normalizedProducts = await Promise.all(
    products.map(async (product, index) => {
      const image = await buildProductImageUrl(product.title, product.image, index);

      if (product.image !== image) {
        await Product.updateOne({ _id: product._id }, { $set: { image } });
      }

      return { ...product.toObject(), image };
    })
  );

  return Response.json(normalizedProducts);
}
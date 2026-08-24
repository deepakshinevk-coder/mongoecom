// import { connectDB } from "@/lib/db";
// import Product from "@/models/Product";

// export async function GET() {
//   await connectDB();
//   const products = await Product.find();
//  await Product.deleteMany(); // Delete all existing products

//  await Product.insertMany([
//     {
//         title: "Blue Sneakers",
//         description: "Stylish blue sneakers for everyday wear.",
//         price: 59.99,
//         category: "Footwear",
//         image: "https://picsum.photos/500/300",
//     },
//     {
//         title: "Red Dress", 
//         description: "Elegant red dress for special occasions.",
//         price: 79.99,
//         category: "Clothing",
//         image: "https://picsum.photos/500/300",
//     },
//     {
//         title: "Wireless Headphones",
//         description: "High-quality wireless headphones with noise cancellation.",
//         price: 129.99,
//         category: "Electronics",
//         image: "https://picsum.photos/500/300",
//     }  
//  ]);
//  return Response.json({ message: "Database seeded successfully" });
// }
    import mongoose from "mongoose";

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) {
        return;
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
};
export default connectDB;
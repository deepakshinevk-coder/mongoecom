import OpenAI from "openai";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { query } = await req.json();
  const aiRes = await openai.chat.completions.create({
    model: "GPT-4o-mini",
    messages: [
      { role: "system", content: "Convert this into a short product Keyword" + query },
    ],
  });
  const keyword = aiRes.choices[0].message.content.trim();
  await connectDB();
  const products = await Product.find({
    title: { $regex: keyword, $options: "i" },
  });
  return Response.json(products);
}

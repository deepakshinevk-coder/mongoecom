"use client";

import { useEffect, useState } from "react";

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

export default function Home() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/product")
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
   const response = fetch("/api/ai-search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
      setProducts,
    });

    const filtered = allProducts.filter((product) =>
      product.title?.toLowerCase().includes(query.toLowerCase())
    );

    setProducts(filtered);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="h-48 rounded-xl bg-gray-200" />
                <div className="mt-4 h-4 w-2/3 rounded bg-gray-200" />
                <div className="mt-2 h-4 w-1/2 rounded bg-gray-200" />
                <div className="mt-4 h-6 w-1/3 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 text-center m-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
            New Collection
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Featured Products
          </h1>

          <div className="flex flex-col items-center justify-center gap-4">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search products..."
              className="mt-4 bg-black w-full max-w-md rounded-lg border border-gray-300 py-2 px-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 "
            />
            <button
              type="button"
              onClick={handleSearch}
              className="mt-4 w-full cursor-pointer max-w-md rounded-lg bg-indigo-600 py-2 px-4 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Search
            </button>
          </div>
        </header>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
            No products available right now.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product._id || product.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="bg-gray-100 p-4">
                  <img
                    src={product.image || buildProductImageUrl(product.title)}
                    alt={product.title}
                    className="h-52 w-full rounded-xl object-cover"
                    onError={(event) => {
                      event.currentTarget.src = buildProductImageUrl(product.title);
                    }}
                  />
                </div>

                <div className="space-y-3 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-medium text-indigo-700">
                      {product.category || "General"}
                    </span>
                    <span className="text-lg font-bold text-gray-900">
                      ${product.price ?? 0}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">
                    {product.title}
                  </h2>

                  <p className="text-sm leading-6 text-gray-600 line-clamp-3">
                    {product.description}
                  </p>

                  <button className="mt-2 w-full rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700">
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

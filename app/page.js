"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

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
    if (!query.trim()) {
      setProducts(allProducts);
      return;
      console.log(data);
    }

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
                  <Image
                    src={
                      typeof product.image === "string" && product.image.trim().length > 0
                        ? product.image
                        : "/images/product-placeholder.svg"
                    }
                    alt={product.title}
                    width={800}
                    height={600}
                    loading="eager"
                    className="h-52 w-full rounded-xl object-cover"
                    onError={(event) => {
                      event.currentTarget.src = "/images/product-placeholder.svg";
                    }}
                    unoptimized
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

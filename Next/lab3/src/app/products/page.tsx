"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/app/types/product";
import ProductCard from "@/app/custom_components/ProductCard";
import Button from "@/app/custom_components/Button";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");

  async function load(url: string) {
    try {
      const res = await axios.get(url);
      const list: Product[] = res.data;
      setProducts(list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      setError("");
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
    setLoading(false);
  }

  useEffect(() => {
    async function first() {
      try {
        const res = await axios.get("http://localhost:4000/products");
        const list: Product[] = res.data;
        setProducts(list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      } catch (err) {
        setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
      }
      setLoading(false);
    }
    first();
  }, []);

  function search() {
    if (keyword === "") load("http://localhost:4000/products");
    else load(`http://localhost:4000/products/search?keyword=${keyword}`);
  }

  async function toggle(id: number) {
    try {
      await axios.patch(`http://localhost:4000/products/${id}/toggle`);
      setProducts(products.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)));
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  async function remove(id: number) {
    if (!confirm("Delete this product?")) return;
    try {
      await axios.delete(`http://localhost:4000/products/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link href="/products/new" className="px-4 py-2 rounded bg-brand text-white hover:bg-brand-dark">
          Add Product
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <label className="flex-1">
          <span className="sr-only">Search</span>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search products..."
            className="w-full px-3 py-2 rounded border border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </label>
        <Button onClick={search}>Search</Button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map((c) => (
          <Link
            key={c}
            href={`/products/category/${c}`}
            className="px-3 py-1 rounded-full text-sm bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
          >
            {c}
          </Link>
        ))}
      </div>

      {error && <div className="p-3 mb-4 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-48 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
          ))}
        </div>
      )}

      {!loading && !error && products.length === 0 && <p>No products yet</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="space-y-2">
            <ProductCard product={p} />
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => toggle(p.id)}>Toggle Active</Button>
              <Button variant="danger" onClick={() => remove(p.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

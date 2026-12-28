"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "../types/product";
import ProductCard from "../custom_components/ProductCard";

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
    load("http://localhost:4000/products");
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
      <h1>Products</h1>
      <Link href="/products/new">Add Product</Link>

      <div>
        <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <button onClick={search}>Search</button>
      </div>

      <div>
        {categories.map((c) => (
          <Link key={c} href={`/products/category/${c}`}> {c} </Link>
        ))}
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && products.length === 0 && <p>No products yet</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {products.map((p) => (
          <div key={p.id}>
            <ProductCard product={p} />
            <button onClick={() => toggle(p.id)}>Toggle Active</button>
            <button onClick={() => remove(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
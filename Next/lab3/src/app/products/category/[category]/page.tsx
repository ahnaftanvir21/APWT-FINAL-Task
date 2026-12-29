"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { Product } from "@/app/types/product";
import ProductCard from "@/app/custom_components/ProductCard";

export default function CategoryPage() {
  const { category } = useParams();
  const name = decodeURIComponent(category as string);
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get(`http://localhost:4000/products/category/${name}`);
        setProducts(res.data);
      } catch (err) {
        setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
      }
    }
    load();
  }, [name]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Category: {name}</h1>
      <Link href="/products" className="text-brand hover:underline dark:text-brand-light">Back to products</Link>

      {error && <div className="p-3 my-4 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

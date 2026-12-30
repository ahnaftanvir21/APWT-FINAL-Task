"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { Product } from "@/app/types/product";
import PriceStockForm from "@/app/custom_components/PriceStockForm";
import Button from "@/app/custom_components/Button";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const res = await axios.get(`http://localhost:4000/products/${id}`);
      setProduct(res.data);
      setError("");
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  useEffect(() => {
    async function first() {
      try {
        const res = await axios.get(`http://localhost:4000/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
      }
    }
    first();
  }, [id]);

  async function toggle() {
    try {
      await axios.patch(`http://localhost:4000/products/${id}/toggle`);
      if (product) setProduct({ ...product, isActive: !product.isActive });
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  if (!product) {
    return error ? (
      <div className="p-3 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>
    ) : (
      <div className="h-64 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
    );
  }

  return (
    <div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-1">
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        {error && <div className="p-3 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>}
        <p>ID: {product.id}</p>
        <p>Description: {product.description ?? "No description"}</p>
        <p>Price: ${Number(product.price)}</p>
        <p>Stock: {product.stock}</p>
        <p>Category: {product.category}</p>
        <p>
          Status:{" "}
          <span className={`text-xs px-2 py-1 rounded-full ${product.isActive ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"}`}>
            {product.isActive ? "Active" : "Inactive"}
          </span>
        </p>
        <p>Created: {product.createdAt}</p>
        <p>Updated: {product.updatedAt}</p>

        <div className="flex gap-2 pt-3">
          <Button variant="secondary" onClick={toggle}>Toggle Active</Button>
          <Link href={`/products/${id}/edit`} className="px-4 py-2 rounded text-sm bg-brand text-white hover:bg-brand-dark">
            Edit
          </Link>
        </div>
      </div>

      <PriceStockForm product={product} onUpdated={load} />

      <Link href="/products" className="text-brand hover:underline dark:text-brand-light">Back to products</Link>
    </div>
  );
}

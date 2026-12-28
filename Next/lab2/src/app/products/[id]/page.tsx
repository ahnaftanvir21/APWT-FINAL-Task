"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { Product } from "@/app/types/product";
import PriceStockForm from "@/app/custom_components/PriceStockForm";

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
    load();
  }, []);

  async function toggle() {
    try {
      await axios.patch(`http://localhost:4000/products/${id}/toggle`);
      if (product) setProduct({ ...product, isActive: !product.isActive });
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  if (!product) return <p style={{ color: "red" }}>{error || "Loading..."}</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>ID: {product.id}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created: {product.createdAt}</p>
      <p>Updated: {product.updatedAt}</p>

      <button onClick={toggle}>Toggle Active</button>
      <Link href={`/products/${id}/edit`}>Edit</Link>
      <PriceStockForm product={product} onUpdated={load} />
      <Link href="/products">Back to products</Link>
    </div>
  );
}
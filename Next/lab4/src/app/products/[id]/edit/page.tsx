"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Product } from "@/app/types/product";
import ProductForm from "@/app/custom_components/ProductForm";

export default function EditProduct() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get(`http://localhost:4000/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
      }
    }
    load();
  }, [id]);

  async function update(data: Partial<Product>) {
    try {
      await axios.put(`http://localhost:4000/products/${id}`, data);
      router.push(`/products/${id}`);
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  if (!product) {
    return error ? (
      <div className="p-3 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>
    ) : (
      <div className="h-64 max-w-md rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
      <ProductForm initial={product} onSubmit={update} error={error} />
    </div>
  );
}

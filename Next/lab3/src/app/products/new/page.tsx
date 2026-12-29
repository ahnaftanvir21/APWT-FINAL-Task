"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Product } from "@/app/types/product";
import ProductForm from "@/app/custom_components/ProductForm";

export default function NewProduct() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function create(data: Partial<Product>) {
    try {
      await axios.post("http://localhost:4000/products", data);
      router.push("/products");
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
      <ProductForm onSubmit={create} error={error} />
    </div>
  );
}

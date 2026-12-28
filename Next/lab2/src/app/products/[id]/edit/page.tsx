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

  if (!product) return <p style={{ color: "red" }}>{error || "Loading..."}</p>;

  return (
    <div>
      <h1>Edit Product</h1>
      <ProductForm initial={product} onSubmit={update} error={error} />
    </div>
  );
}
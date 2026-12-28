"use client";
import { useEffect, useState } from "react";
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
      <h1>Category: {name}</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
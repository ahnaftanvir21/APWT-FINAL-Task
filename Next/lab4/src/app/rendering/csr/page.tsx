"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Product } from "@/app/types/product";

export default function CSRPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get("http://localhost:4000/products");
        setProducts(res.data);
        setTime(new Date().toLocaleTimeString());
      } catch (err) {
        setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
      }
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">CSR</h1>
      {time && <p>Data received at: {time}</p>}
      {error && <p className="text-red-600">{error}</p>}
      {loading && <p>Loading...</p>}
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}

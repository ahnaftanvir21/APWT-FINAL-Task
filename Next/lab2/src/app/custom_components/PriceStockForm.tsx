"use client";
import { useState } from "react";
import axios from "axios";
import { Product } from "../types/product";

type Props = {
  product: Product;
  onUpdated: () => void;
};

export default function PriceStockForm({ product, onUpdated }: Props) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [error, setError] = useState("");

  async function update() {
    try {
      await axios.patch(`http://localhost:4000/products/${product.id}`, { price: Number(price), stock: Number(stock) });
      setError("");
      onUpdated();
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
  }

  return (
    <div>
      <p>Price: <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></p>
      <p>Stock: <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} /></p>
      <button onClick={update}>Update</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
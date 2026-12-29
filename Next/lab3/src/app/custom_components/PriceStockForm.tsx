"use client";
import { useState } from "react";
import axios from "axios";
import { Product } from "@/app/types/product";
import Button from "./Button";

type Props = {
  product: Product;
  onUpdated: () => void;
};

export default function PriceStockForm({ product, onUpdated }: Props) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function update() {
    setSaving(true);
    try {
      await axios.patch(`http://localhost:4000/products/${product.id}`, { price: Number(price), stock: Number(stock) });
      setError("");
      onUpdated();
    } catch (err) {
      setError(axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong");
    }
    setSaving(false);
  }

  const input = "w-full mt-1 px-3 py-2 rounded border border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand";

  return (
    <div className="space-y-3 max-w-md bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm my-4">
      <h3 className="font-bold">Update Price & Stock</h3>
      <label className="block">
        Price
        <input type="number" className={input} value={price} onChange={(e) => setPrice(e.target.value)} />
      </label>
      <label className="block">
        Stock
        <input type="number" className={input} value={stock} onChange={(e) => setStock(e.target.value)} />
      </label>
      {error && <div className="p-3 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>}
      <Button onClick={update} disabled={saving}>{saving ? "Updating..." : "Update"}</Button>
    </div>
  );
}

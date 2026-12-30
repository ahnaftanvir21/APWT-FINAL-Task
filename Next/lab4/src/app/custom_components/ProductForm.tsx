"use client";
import { useState } from "react";
import { Product } from "@/app/types/product";
import Button from "./Button";

type Props = {
  initial?: Product;
  onSubmit: (data: Partial<Product>) => Promise<void>;
  error: string;
};

export default function ProductForm({ initial, onSubmit, error }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [stock, setStock] = useState(initial ? String(initial.stock) : "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [isActive, setIsActive] = useState(initial?.isActive ?? true);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  async function submit(e: { preventDefault: () => void }) {
    e.preventDefault();
    setSubmitted(true);
    const data: Partial<Product> = { name, price: Number(price), category, isActive };
    if (description !== "") data.description = description;
    if (stock !== "") data.stock = Number(stock);
    setSaving(true);
    await onSubmit(data);
    setSaving(false);
  }

  const input = (bad: boolean) =>
    `w-full mt-1 px-3 py-2 rounded border bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-brand ${
      bad ? "border-red-500" : "border-gray-300 dark:border-gray-600"
    }`;

  return (
    <form onSubmit={submit} className="space-y-4 max-w-md bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
      <label className="block">
        Name
        <input className={input(submitted && name.trim() === "")} value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="block">
        Description
        <input className={input(false)} value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <label className="block">
        Price
        <input type="number" className={input(submitted && Number(price) <= 0)} value={price} onChange={(e) => setPrice(e.target.value)} />
      </label>
      <label className="block">
        Stock
        <input type="number" className={input(submitted && Number(stock) < 0)} value={stock} onChange={(e) => setStock(e.target.value)} />
      </label>
      <label className="block">
        Category
        <input className={input(submitted && category.trim() === "")} value={category} onChange={(e) => setCategory(e.target.value)} />
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
        Active
      </label>

      {error && <div className="p-3 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>}

      <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
    </form>
  );
}

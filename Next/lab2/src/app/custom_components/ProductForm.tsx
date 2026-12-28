"use client";
import { useState } from "react";
import { Product } from "../types/product";

type Props = {
  initial?: Product;
  onSubmit: (data: Partial<Product>) => void;
  error: string;
};

export default function ProductForm({ initial, onSubmit, error }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [stock, setStock] = useState(initial ? String(initial.stock) : "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [isActive, setIsActive] = useState(initial?.isActive ?? true);

  function submit(e: { preventDefault: () => void }) {
    e.preventDefault();
    const data: Partial<Product> = { name, price: Number(price), category, isActive };
    if (description !== "") data.description = description;
    if (stock !== "") data.stock = Number(stock);
    onSubmit(data);
  }

  return (
    <form onSubmit={submit}>
      <p>Name: <input value={name} onChange={(e) => setName(e.target.value)} /></p>
      <p>Description: <input value={description} onChange={(e) => setDescription(e.target.value)} /></p>
      <p>Price: <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></p>
      <p>Stock: <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} /></p>
      <p>Category: <input value={category} onChange={(e) => setCategory(e.target.value)} /></p>
      <p><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} /> Active</p>
      <button type="submit">Save</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
import { Product } from "../types/page";


const d = "2026-01-01";

export const products: Product[] = [
  { id: 1, name: "iPhone 15", description: "Apple phone", price: 999, stock: 50, category: "Electronics", isActive: true, createdAt: d, updatedAt: d },
  { id: 2, name: "Galaxy S24", description: "Samsung phone", price: 899, stock: 30, category: "Electronics", isActive: true, createdAt: d, updatedAt: d },
  { id: 3, name: "T-Shirt", description: null, price: 20, stock: 100, category: "Clothing", isActive: true, createdAt: d, updatedAt: d },
  { id: 4, name: "Jacket", description: "Denim jacket", price: 80, stock: 10, category: "Clothing", isActive: false, createdAt: d, updatedAt: d },
  { id: 5, name: "Clean Code", description: "Programming book", price: 35, stock: 40, category: "Books", isActive: true, createdAt: d, updatedAt: d },
  { id: 6, name: "Atomic Habits", description: "Self-help book", price: 25, stock: 60, category: "Books", isActive: true, createdAt: d, updatedAt: d },
];
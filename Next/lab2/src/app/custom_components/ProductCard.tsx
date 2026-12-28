import Link from "next/link";
import styles from "./ProductCard.module.css";
import { Product } from "../types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className={styles.card}>
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link href={`/products/${product.id}`} className={styles.link}>View details</Link>
    </div>
  );
}
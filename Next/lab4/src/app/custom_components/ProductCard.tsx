import Link from "next/link";
import { Product } from "@/app/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div
      className={`p-4 rounded-lg border shadow-sm bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700 ${
        product.isActive ? "" : "opacity-50"
      }`}
    >
      <h3 className="text-lg font-bold">{product.name}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
      <p>Price: ${Number(product.price)}</p>
      <p>Stock: {product.stock}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300">{product.description ?? "No description"}</p>

      <div className="flex gap-2 my-2">
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            product.isActive ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>
        {product.stock < 10 && (
          <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">Low stock</span>
        )}
      </div>

      <Link href={`/products/${product.id}`} className="text-brand hover:underline dark:text-brand-light">
        View details
      </Link>
    </div>
  );
}

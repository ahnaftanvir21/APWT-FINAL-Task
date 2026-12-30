import axios from "axios";
import { Product } from "@/app/types/product";

export default async function Home() {
  let products: Product[] = [];
  let error = "";

  try {
    const res = await axios.get("http://localhost:4000/products");
    products = res.data;
  } catch (err) {
    error = axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong";
  }

  const stats = [
    { label: "Total products", value: products.length },
    { label: "Active products", value: products.filter((p) => p.isActive).length },
    { label: "Total stock", value: products.reduce((sum, p) => sum + p.stock, 0) },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold text-brand dark:text-brand-light">Product Dashboard</h1>
      <p className="text-gray-600 dark:text-gray-300 mt-2 mb-6">Manage your products easily.</p>

      {error && <div className="p-3 mb-4 rounded border border-red-400 bg-red-100 text-red-700">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-6 rounded-lg shadow-sm bg-white dark:bg-gray-800">
            <p className="text-3xl font-bold text-brand dark:text-brand-light">{s.value}</p>
            <p className="text-gray-600 dark:text-gray-300">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

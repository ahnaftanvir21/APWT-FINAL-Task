import axios from "axios";
import { Product } from "./types/product";

export default async function Home() {
  let products: Product[] = [];
  let error = "";

  try {
    const res = await axios.get("http://localhost:4000/products");
    products = res.data;
  } catch (err) {
    error = axios.isAxiosError(err) ? String(err.response?.data?.message ?? err.message) : "Something went wrong";
  }

  return (
    <div>
      <h1>Product Dashboard</h1>
      <p>Manage your products easily.</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>Total products: {products.length}</p>
      <p>Active products: {products.filter((p) => p.isActive).length}</p>
      <p>Total stock: {products.reduce((sum, p) => sum + p.stock, 0)}</p>
    </div>
  );
}
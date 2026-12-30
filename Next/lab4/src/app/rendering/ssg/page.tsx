import axios from "axios";
import { Product } from "@/app/types/product";
import RenderInfo from "@/app/custom_components/RenderInfo";

export const dynamic = "force-static";

export default async function SSGPage() {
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
      <h1 className="text-2xl font-bold mb-4">SSG</h1>
      <RenderInfo label="SSG" />
      {error && <p className="text-red-600">{error}</p>}
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}

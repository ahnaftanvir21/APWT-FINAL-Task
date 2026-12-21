import Image from "next/image";
import { products } from "./data/page";

export default function Home() {
  return (
    <div>
      <h1>Product dashboard</h1>
      <p>Manage your poroduct easily!</p>
      <p>Total Products: {products.length}</p>
      <p>Active Products: {products.filter((p)=>p.isActive).length}</p>
      <p>Total Stock: {products.reduce((sum,p)=>sum+p.stock,0)}</p>
    </div>
  );
}

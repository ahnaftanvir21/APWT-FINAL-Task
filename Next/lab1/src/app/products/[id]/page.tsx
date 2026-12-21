import { products } from "@/app/data/page";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductDetails({params}:{params:Promise<{id:string}>}) {
    const {id} = await params;
    const product = products.find((p)=>p.id === Number(id));
    if(!product) notFound();
    return(
        <div>
             <h1>{product.name}</h1>
            <p>ID: {product.id}</p>
            <p>Description: {product.description ?? "No description"}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created: {product.createdAt}</p>
            <p>Updated: {product.updatedAt}</p>
            <Link href="/products">Back to products</Link>
        </div>
    )

}
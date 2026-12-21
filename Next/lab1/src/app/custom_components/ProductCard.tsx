import Link from "next/link";
import { Product } from "../types/page";
import style from "./productCard.module.css"
export default function ProductCard({product}:{product:Product}){
    return(
        <div className={style.card}>
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>{product.description ?? "No description"}</p>
            <p>{product.isActive ? "Active" : "Inactive"}</p>
            <Link href={`/products/${product.id}`}>View details</Link>

        </div>
    )
}
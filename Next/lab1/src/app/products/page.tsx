import ProductCard from "../custom_components/ProductCard";
import { products } from "../data/page";


export default function productPage(){
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {products.map((p)=>(
                <ProductCard key={p.id} product={p} />
            ))}
        </div>
    )
}
import "./ProductGrid.css";
import ProductCard from "../ProductCard/ProductCard";

function ProductGrid({ products }) {
    return (
        <section aria-labelledby="catalog-heading">
            <h2 id="catalog-heading">Product catalog</h2>
            {/* TODO: Accept products as a prop and use map() to render ProductCard components. */}
            <div className="row gx-3 gy-3">
                {products.map((p) => (
                    <ProductCard product={p} key={p.id} />
                ))}
            </div>
        </section>
    );
}

export default ProductGrid;

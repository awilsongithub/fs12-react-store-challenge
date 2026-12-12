import "./ProductGrid.css";
import ProductCard from "../ProductCard/ProductCard";

function ProductGrid({ products, onSetFavorite, onAddToCart }) {
    return (
        <section aria-labelledby="catalog-heading">
            <h2 id="catalog-heading" className="sc catalog-heading">
                The Price List
            </h2>
            {/* TODO: Accept products as a prop and use map() to render ProductCard components. */}
            <div className="row gx-4 gy-4">
                {products.map((p) => (
                    <ProductCard
                        product={p}
                        key={p.id}
                        onSetFavorite={(id) => onSetFavorite(id)}
                        onAddToCart={(id) => onAddToCart(id)}
                    />
                ))}
            </div>
        </section>
    );
}

export default ProductGrid;

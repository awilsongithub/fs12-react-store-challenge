import "./ProductCard.css";

function ProductCard({ product }) {
    return (
        <article className="col-12 col-md-6 col-lg-4">
            <div className="card product-card h-100 border-0 shadow-sm">
                {/* TODO: Use product props to build this card. */}
                <div className="product-art">?</div>
                <div className="card-body d-flex flex-column">
                    <h3 className="h5">{product.name}</h3>
                    <p className="text-secondary flex-grow-1">
                        {product.description}
                    </p>
                    {/* TODO: Display the price and add an action. */}
                </div>
            </div>
        </article>
    );
}
export default ProductCard;

import "./ProductCard.css";

function ProductCard({ product, onSetFavorite, onAddToCart }) {
    return (
        <article className="col-12 col-md-6 col-lg-4">
            <div className="product-card h-100">
                <div className="product-card-inner">
                    <div className="d-flex justify-content-between align-items-baseline gap-2">
                        <span className="sc case-no">
                            Case No. {product.id}.
                        </span>
                        <span className="price">
                            Price <strong>${product.price.toFixed(2)}</strong>
                        </span>
                    </div>

                    <div className="product-art">
                        <img src={product.image} alt={product.name} />
                    </div>

                    <h3 className="sc product-name">{product.name}</h3>
                    <p className="product-category">— {product.category} —</p>
                    <p className="product-description">{product.description}</p>

                    <div className="product-actions">
                        <button
                            type="button"
                            className="btn-outline-ink like-button"
                            aria-label={`Like ${product.name}, ${product.numLikes} likes`}
                            onClick={(e) => onSetFavorite(product.id)}
                        >
                            <svg
                                aria-hidden="true"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="var(--oxblood)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
                            </svg>
                            <span>{product.numLikes}</span>
                        </button>
                        <button
                            type="button"
                            className="btn-ink"
                            onClick={(e) => onAddToCart(product.id)}
                        >
                            Add to Order
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}
export default ProductCard;

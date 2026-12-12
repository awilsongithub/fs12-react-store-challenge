import Header from "../Header/Header";
import ProductGrid from "../ProductGrid/ProductGrid";
import "./App.css";
import { products as initalProducts } from "../../data/products";
import { useState } from "react";
import Search from "../Search/Search";
import {
    filterBySearchTerm,
    updateNumLikes,
    addToCart,
    countUniqueInCart,
} from "../../services/godService";

export default function App() {
    // Full product list (holds likes) + the current search term.
    // The visible list is derived from both, so likes survive new searches.
    const [allProducts, setAllProducts] = useState(initalProducts);
    const [searchTerm, setSearchTerm] = useState("");
    const products = filterBySearchTerm(allProducts, searchTerm);
    const [inCart, setInCart] = useState([]); // [{ productId, numInCart }]

    // handle search changes.
    function handleSearchChange(newSearchTerm) {
        setSearchTerm(newSearchTerm);
    }

    function handleSetFavorite(productId) {
        setAllProducts((prev) => updateNumLikes(prev, productId));
    }

    function handleAddToCart(productId) {
        // Functional update: always works from the latest cart, even on fast double-clicks.
        setInCart((prevCart) => addToCart(prevCart, productId));
    }

    return (
        <div className="app-shell">
            {/* TODO: Build the page from your components and product data. */}
            <Header cartCount={countUniqueInCart(inCart)} />

            <main className="container">
                <div className="catalogue-frame">
                    <div className="catalogue-frame-inner">
                        <Search onChange={handleSearchChange} />
                        {/* TODO: Pass products into ProductGrid and render the catalog. */}
                        <ProductGrid
                            products={products}
                            onSetFavorite={handleSetFavorite}
                            onAddToCart={handleAddToCart}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

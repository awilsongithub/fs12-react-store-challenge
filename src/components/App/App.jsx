import Header from "../Header/Header";
import ProductGrid from "../ProductGrid/ProductGrid";
import "./App.css";
import { products as initalProducts } from "../../data/products";
import { useState } from "react";
import Search from "../Search/Search";

function App() {
    const [products, setProducts] = useState(initalProducts);

    // handle search changes.
    function onChange(searchTerm) {
        console.warn("FROM APPJS", searchTerm);

        const filtered = initalProducts.filter((p) => {
            let keep = false;
            Object.values(p).forEach((val) => {
                val = String(val).toLowerCase();
                if (val.includes(searchTerm.toLowerCase())) {
                    keep = true;
                }
            });
            return keep;
        });
        setProducts(filtered);
    }

    return (
        <div className="app-shell">
            {/* TODO: Build the page from your components and product data. */}
            <Header />

            <main className="container py-5">
                <Search onChange={onChange} />
                {/* <h1>TechHub</h1> */}
                {/* TODO: Pass products into ProductGrid and render the catalog. */}
                <ProductGrid products={products} />
            </main>
        </div>
    );
}

export default App;

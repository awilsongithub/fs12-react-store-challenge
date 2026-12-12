// Only these fields are searched (not image URLs, ids or like counts).
const SEARCHABLE_FIELDS = ["name", "category", "description"];

export function filterBySearchTerm(allProducts, searchTerm) {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return allProducts;

    return allProducts.filter((p) =>
        SEARCHABLE_FIELDS.some((field) =>
            String(p[field]).toLowerCase().includes(term)
        )
    );
}

// Returns a NEW array with a NEW object for the liked product.
// Never changes the existing product objects (React state must not be mutated).
export function updateNumLikes(products, productId) {
    return products.map((p) =>
        p.id === productId ? { ...p, numLikes: p.numLikes + 1 } : p
    );
}

// inCart is an array of { productId, numInCart } objects.
// Returns a NEW array (never mutates state): bumps numInCart if the product
// is already in the cart, otherwise adds it with numInCart: 1.
export function addToCart(inCart, productId) {
    const alreadyInCart = inCart.some((item) => item.productId === productId);

    if (alreadyInCart) {
        return inCart.map((item) =>
            item.productId === productId
                ? { ...item, numInCart: item.numInCart + 1 }
                : item
        );
    }

    return [...inCart, { productId, numInCart: 1 }];
}

// Number of DIFFERENT products in the cart (10 of one product counts as 1).
// Each product appears once in inCart, so this is just the array length.
export function countUniqueInCart(inCart) {
    return inCart.length;
}

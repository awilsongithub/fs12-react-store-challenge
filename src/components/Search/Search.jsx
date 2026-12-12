function Search({ value, onChange }) {
    return (
        <form
            role="search"
            className="w-100 d-flex justify-content-start mb-4"
            onSubmit={(e) => e.preventDefault()}
        >
            <label htmlFor="product-search" className="visually-hidden">
                Search products
            </label>
            <div className="" style={{ maxWidth: "400px" }}>
                <input
                    id="product-search"
                    type="search"
                    className="form-control form-control-lg"
                    placeholder="Search products..."
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                />
            </div>
        </form>
    );
}

export default Search;

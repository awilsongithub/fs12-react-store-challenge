import "./Search.css";

function Search({ value, onChange }) {
    return (
        <form
            role="search"
            className="catalogue-search"
            onSubmit={(e) => e.preventDefault()}
        >
            <label htmlFor="product-search" className="sc search-label">
                Search the Catalogue:
            </label>
            <input
                id="product-search"
                type="search"
                className="search-input"
                placeholder="Name of article…"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
            <button type="submit" className="btn-ink">
                Find
            </button>
        </form>
    );
}

export default Search;

import "./Header.css";

// Hard-coded for now: replace with real cart state later.
const cartCount = 3;

function Header() {
    return (
        <header className="site-header">
            <nav className="container py-3 d-flex gap-3 align-items-center justify-content-between">
                <div className="d-flex align-items-baseline gap-3">
                    <span className="brand sc">TechHub</span>
                    <span className="tagline d-none d-md-inline">
                        Illustrated Catalogue of Modern Apparatus
                    </span>
                </div>
                <button
                    type="button"
                    className="cart-button btn-outline-ink"
                    aria-label={`Cart, ${cartCount} items`}
                >
                    <svg
                        aria-hidden="true"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="9" cy="20" r="1.4" />
                        <circle cx="18" cy="20" r="1.4" />
                        <path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h8.8a1.5 1.5 0 0 0 1.5-1.1L21 7H6" />
                    </svg>
                    <span className="cart-count" aria-hidden="true">
                        {cartCount}
                    </span>
                </button>
            </nav>
        </header>
    );
}

export default Header;

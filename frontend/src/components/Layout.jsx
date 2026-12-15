const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard" },
    { id: "products", label: "Products" },
];

function Layout({ user, page, onNavigate, onLogout, children }) {
    const isAdmin = user.role === "admin";

    return (
        <div className="app">
            <header className="topbar">
                <div className="topbar-title">
                    <strong>Inventory Management System</strong>
                    <span className={`badge ${isAdmin ? "badge-admin" : "badge-staff"}`}>
                        {isAdmin ? "Admin" : "Staff"}
                    </span>
                </div>

                <nav className="topbar-nav">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={`nav-item ${page === item.id ? "active" : ""}`}
                            onClick={() => onNavigate(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="topbar-user">
                    <span>{user.name}</span>
                    <button type="button" className="btn btn-small" onClick={onLogout}>
                        Logout
                    </button>
                </div>
            </header>

            <main className="main">{children}</main>
        </div>
    );
}

export default Layout;

import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

const money = (value) =>
    `Rs. ${Number(value || 0).toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function StatCard({ label, value, hint, tone }) {
    return (
        <div className={`stat-card ${tone || ""}`}>
            <span className="stat-label">{label}</span>
            <strong className="stat-value">{value}</strong>
            {hint && <span className="stat-hint">{hint}</span>}
        </div>
    );
}

function Dashboard({ user, isAdmin, onNavigate }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                setProducts(await getProducts());
            } catch (error) {
                console.error("Error loading dashboard:", error);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) {
        return <p className="muted">Loading dashboard...</p>;
    }

    const totalUnits = products.reduce((sum, p) => sum + Number(p.quantity), 0);
    const stockValue = products.reduce((sum, p) => sum + Number(p.price) * Number(p.quantity), 0);
    const categories = new Set(products.map((p) => p.category)).size;
    const lowStock = products.filter((p) => Number(p.quantity) <= Number(p.minimum_stock));

    return (
        <div className="page">
            <div className="page-header">
                <div>
                    <h1>Welcome, {user.name}</h1>
                    <p className="muted">
                        {isAdmin
                            ? "You are signed in as Admin: you can add, edit and delete products."
                            : "You are signed in as Staff: you can view products and stock levels."}
                    </p>
                </div>
                <button type="button" className="btn btn-primary" onClick={() => onNavigate("products")}>
                    {isAdmin ? "Manage products" : "View products"}
                </button>
            </div>

            <div className="stats-grid">
                <StatCard label="Products" value={products.length} hint="items in the catalogue" />
                <StatCard label="Units in stock" value={totalUnits.toLocaleString()} hint="across all products" />
                <StatCard
                    label="Low stock"
                    value={lowStock.length}
                    hint="at or below minimum"
                    tone={lowStock.length > 0 ? "warn" : "ok"}
                />
                {isAdmin ? (
                    <StatCard label="Stock value" value={money(stockValue)} hint="price x quantity" />
                ) : (
                    <StatCard label="Categories" value={categories} hint="product categories" />
                )}
            </div>

            <section className="card">
                <div className="card-header">
                    <h2>Low stock alerts</h2>
                    <button type="button" className="link-button" onClick={() => onNavigate("products")}>
                        View products
                    </button>
                </div>
                {lowStock.length === 0 ? (
                    <p className="muted">All products are above their minimum stock level.</p>
                ) : (
                    <ul className="list">
                        {lowStock.map((p) => (
                            <li key={p.id}>
                                <span>{p.name}</span>
                                <span className="pill pill-warn">
                                    {p.quantity} left (min {p.minimum_stock})
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}

export default Dashboard;

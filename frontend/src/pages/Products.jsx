import { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import { getProducts, deleteProduct, errorMessage } from "../services/api";

function Products({ isAdmin }) {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null); // null = closed, "new" = add, object = edit
    const [message, setMessage] = useState("");

    const loadProducts = async () => {
        try {
            setProducts(await getProducts());
        } catch (error) {
            console.error("Error loading products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProducts()
            .then(setProducts)
            .catch((error) => console.error("Error loading products:", error))
            .finally(() => setLoading(false));
    }, []);

    const handleSaved = (text) => {
        setEditing(null);
        setMessage(text);
        loadProducts();
    };

    const handleDelete = async (product) => {
        if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
            return;
        }
        try {
            await deleteProduct(product.id);
            setMessage("Product deleted");
            loadProducts();
        } catch (error) {
            setMessage(errorMessage(error, "Failed to delete product"));
        }
    };

    const term = search.trim().toLowerCase();
    const visible = products.filter((p) =>
        [p.name, p.category, p.supplier].some((field) => (field || "").toLowerCase().includes(term))
    );

    return (
        <div className="page">
            <div className="page-header">
                <div>
                    <h1>Products</h1>
                    <p className="muted">
                        {isAdmin ? "Add, edit and delete products." : "View-only list. Ask an Admin to change product details."}
                    </p>
                </div>
                {isAdmin && editing === null && (
                    <button type="button" className="btn btn-primary" onClick={() => setEditing("new")}>
                        + Add product
                    </button>
                )}
            </div>

            {message && (
                <div className="alert alert-success" onClick={() => setMessage("")}>
                    {message}
                </div>
            )}

            {isAdmin && editing !== null && (
                <ProductForm
                    key={editing === "new" ? "new" : editing.id}
                    product={editing === "new" ? null : editing}
                    onSaved={handleSaved}
                    onCancel={() => setEditing(null)}
                />
            )}

            <section className="card">
                <div className="card-header">
                    <h2>All products ({visible.length})</h2>
                    <input
                        className="search"
                        placeholder="Search name, category or supplier"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {loading ? (
                    <p className="muted">Loading products...</p>
                ) : visible.length === 0 ? (
                    <p className="muted">No products found.</p>
                ) : (
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Min stock</th>
                                    <th>Supplier</th>
                                    <th>Status</th>
                                    {isAdmin && <th>Actions</th>}
                                </tr>
                            </thead>
                            <tbody>
                                {visible.map((p) => {
                                    const low = Number(p.quantity) <= Number(p.minimum_stock);
                                    return (
                                        <tr key={p.id}>
                                            <td>{p.id}</td>
                                            <td className="strong">{p.name}</td>
                                            <td>{p.category}</td>
                                            <td>Rs. {Number(p.price).toFixed(2)}</td>
                                            <td>{p.quantity}</td>
                                            <td>{p.minimum_stock}</td>
                                            <td>{p.supplier || "-"}</td>
                                            <td>
                                                <span className={`pill ${low ? "pill-warn" : "pill-ok"}`}>
                                                    {low ? "Low stock" : "In stock"}
                                                </span>
                                            </td>
                                            {isAdmin && (
                                                <td className="actions">
                                                    <button type="button" className="btn btn-small" onClick={() => setEditing(p)}>
                                                        Edit
                                                    </button>
                                                    <button type="button" className="btn btn-small btn-danger" onClick={() => handleDelete(p)}>
                                                        Delete
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default Products;

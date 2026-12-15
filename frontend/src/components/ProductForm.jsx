import { useState } from "react";
import { addProduct, updateProduct, errorMessage } from "../services/api";

const EMPTY = { name: "", category: "", price: "", quantity: "", minimum_stock: "", supplier: "" };

// Used by Admins to add a new product or edit an existing one
function ProductForm({ product, onSaved, onCancel }) {
    const [formData, setFormData] = useState(
        product
            ? {
                  name: product.name,
                  category: product.category,
                  price: product.price,
                  quantity: product.quantity,
                  minimum_stock: product.minimum_stock,
                  supplier: product.supplier || "",
              }
            : EMPTY
    );
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSaving(true);

        const payload = {
            name: formData.name,
            category: formData.category,
            price: Number(formData.price),
            quantity: Number(formData.quantity),
            minimum_stock: Number(formData.minimum_stock || 5),
            supplier: formData.supplier,
        };

        try {
            if (product) {
                await updateProduct(product.id, payload);
            } else {
                await addProduct(payload);
            }
            onSaved(product ? "Product updated" : "Product added");
        } catch (err) {
            setError(errorMessage(err, "Failed to save product"));
        } finally {
            setSaving(false);
        }
    };

    return (
        <form className="card form-card" onSubmit={handleSubmit}>
            <div className="card-header">
                <h2>{product ? `Edit product #${product.id}` : "Add product"}</h2>
                <button type="button" className="link-button" onClick={onCancel}>
                    Close
                </button>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <div className="form-grid">
                <label>
                    Product name
                    <input name="name" value={formData.name} onChange={handleChange} required />
                </label>
                <label>
                    Category
                    <input name="category" value={formData.category} onChange={handleChange} required />
                </label>
                <label>
                    Price (Rs.)
                    <input type="number" name="price" value={formData.price} onChange={handleChange} min="0" step="0.01" required />
                </label>
                <label>
                    Quantity
                    <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="0" required />
                </label>
                <label>
                    Minimum stock
                    <input type="number" name="minimum_stock" value={formData.minimum_stock} onChange={handleChange} min="0" placeholder="5" />
                </label>
                <label>
                    Supplier
                    <input name="supplier" value={formData.supplier} onChange={handleChange} />
                </label>
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? "Saving..." : product ? "Save changes" : "Add product"}
                </button>
                <button type="button" className="btn btn-ghost" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default ProductForm;

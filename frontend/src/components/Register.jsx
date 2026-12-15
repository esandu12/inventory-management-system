import { useState } from "react";
import { register, login, errorMessage } from "../services/api";

function Register({ onRegistered, onGoToLogin }) {
    const [role, setRole] = useState("staff");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(name, email, password, role);
            const { token, user } = await login(email, password);
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));
            onRegistered(user);
        } catch (err) {
            setError(errorMessage(err, "Registration failed"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1 className="auth-title">Inventory Management System</h1>
                <h2>Create account</h2>
                <p className="muted">You will be signed in straight away.</p>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <span className="field-label">Account type</span>
                    <div className="toggle">
                        <button
                            type="button"
                            className={role === "staff" ? "active staff" : ""}
                            onClick={() => setRole("staff")}
                        >
                            Staff member
                        </button>
                        <button
                            type="button"
                            className={role === "admin" ? "active admin" : ""}
                            onClick={() => setRole("admin")}
                        >
                            Admin
                        </button>
                    </div>

                    <label>
                        Full name
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    </label>
                    <label>
                        Email
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </label>
                    <label>
                        Password
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="6" />
                    </label>
                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? "Creating account..." : `Create ${role === "admin" ? "Admin" : "Staff"} account`}
                    </button>
                </form>

                <ul className="role-info">
                    <li><span className="badge badge-admin">Admin</span> Add, edit and delete products</li>
                    <li><span className="badge badge-staff">Staff</span> View products and stock levels</li>
                </ul>

                <p className="switch-auth">
                    Already have an account?{" "}
                    <button type="button" className="link-button" onClick={onGoToLogin}>
                        Sign in
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Register;

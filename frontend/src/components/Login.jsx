import { useState } from "react";
import { login, errorMessage } from "../services/api";

function Login({ onLogin, onGoToRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const { token, user } = await login(email, password);
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));
            onLogin(user);
        } catch (err) {
            setError(errorMessage(err, "Login failed"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1 className="auth-title">Inventory Management System</h1>
                <h2>Sign in</h2>
                <p className="muted">Use your Admin or Staff account.</p>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <label>
                        Email
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </label>
                    <label>
                        Password
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </label>
                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <ul className="role-info">
                    <li><span className="badge badge-admin">Admin</span> Add, edit and delete products</li>
                    <li><span className="badge badge-staff">Staff</span> View products and stock levels</li>
                </ul>

                <p className="switch-auth">
                    No account yet?{" "}
                    <button type="button" className="link-button" onClick={onGoToRegister}>
                        Create an account
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;

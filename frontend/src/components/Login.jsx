import { useState } from "react";
import AuthShell from "./AuthShell";
import PasswordInput from "./PasswordInput";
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
        <AuthShell
            title="Sign in"
            subtitle="Enter your email and password to access your account."
            footer={
                <>
                    Don't have an account?{" "}
                    <button type="button" className="link-button" onClick={onGoToRegister}>
                        Create an account
                    </button>
                </>
            }
        >
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <label>
                    Email address
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        autoComplete="email"
                        required
                    />
                </label>

                <label>
                    Password
                    <PasswordInput
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                    />
                </label>

                <button type="submit" className="btn btn-primary btn-block btn-large" disabled={loading}>
                    {loading ? "Signing in..." : "Sign in"}
                </button>
            </form>

            <p className="auth-note">
                Admins and staff use the same sign-in page. Your access is set by your account type.
            </p>
        </AuthShell>
    );
}

export default Login;

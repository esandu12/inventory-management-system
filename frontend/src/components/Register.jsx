import { useState } from "react";
import AuthShell from "./AuthShell";
import PasswordInput from "./PasswordInput";
import { register, login, errorMessage } from "../services/api";

const ACCOUNT_TYPES = [
    { value: "staff", title: "Staff member", text: "View products and stock levels" },
    { value: "admin", title: "Administrator", text: "Add, edit and delete products" },
];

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
        <AuthShell
            title="Create an account"
            subtitle="Choose your account type and fill in your details."
            footer={
                <>
                    Already have an account?{" "}
                    <button type="button" className="link-button" onClick={onGoToLogin}>
                        Sign in
                    </button>
                </>
            }
        >
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <span className="field-label">Account type</span>
                <div className="account-types">
                    {ACCOUNT_TYPES.map((type) => (
                        <button
                            key={type.value}
                            type="button"
                            className={`account-type ${type.value} ${role === type.value ? "selected" : ""}`}
                            onClick={() => setRole(type.value)}
                            aria-pressed={role === type.value}
                        >
                            <span className="account-type-radio" />
                            <span className="account-type-text">
                                <strong>{type.title}</strong>
                                <span>{type.text}</span>
                            </span>
                        </button>
                    ))}
                </div>

                <label>
                    Full name
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Kamal Perera"
                        autoComplete="name"
                        required
                    />
                </label>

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
                        minLength="6"
                        autoComplete="new-password"
                    />
                    <span className="field-hint">At least 6 characters.</span>
                </label>

                <button type="submit" className="btn btn-primary btn-block btn-large" disabled={loading}>
                    {loading ? "Creating account..." : `Create ${role === "admin" ? "Admin" : "Staff"} account`}
                </button>
            </form>
        </AuthShell>
    );
}

export default Register;

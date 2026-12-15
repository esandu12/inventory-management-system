import { useState } from "react";

import Login from "./components/Login";
import Register from "./components/Register";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";

function readSavedUser() {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!savedUser || !token) {
        return null;
    }
    try {
        return JSON.parse(savedUser);
    } catch {
        return null;
    }
}

function App() {
    const [user, setUser] = useState(readSavedUser);
    const [authPage, setAuthPage] = useState("login");
    const [page, setPage] = useState("dashboard");

    const handleLogin = (loggedInUser) => {
        setUser(loggedInUser);
        setPage("dashboard");
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setAuthPage("login");
    };

    // ---------- Not signed in ----------
    if (!user) {
        return authPage === "register" ? (
            <Register onRegistered={handleLogin} onGoToLogin={() => setAuthPage("login")} />
        ) : (
            <Login onLogin={handleLogin} onGoToRegister={() => setAuthPage("register")} />
        );
    }

    // ---------- Signed in: pages depend on the role ----------
    const isAdmin = user.role === "admin";

    const content =
        page === "products" ? (
            <Products isAdmin={isAdmin} />
        ) : (
            <Dashboard user={user} isAdmin={isAdmin} onNavigate={setPage} />
        );

    return (
        <Layout user={user} page={page} onNavigate={setPage} onLogout={handleLogout}>
            {content}
        </Layout>
    );
}

export default App;

import axios from "axios";

const api = axios.create({
    baseURL: "/api",
});

// Send the login token with every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// If the token is missing or expired, go back to the sign-in page
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = error.config?.url || "";
        if (error.response?.status === 401 && !url.startsWith("/auth/")) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.reload();
        }
        return Promise.reject(error);
    }
);

export const errorMessage = (error, fallback) =>
    error.response?.data?.message || fallback;

// ---------- Auth ----------
export const login = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
};

export const register = async (name, email, password, role) => {
    const response = await api.post("/auth/register", { name, email, password, role });
    return response.data;
};

// ---------- Products ----------
export const getProducts = async () => {
    const response = await api.get("/products");
    return response.data;
};

export const addProduct = async (product) => {
    const response = await api.post("/products", product);
    return response.data;
};

export const updateProduct = async (id, product) => {
    const response = await api.put(`/products/${id}`, product);
    return response.data;
};

export const deleteProduct = async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
};

export default api;


import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
});

// Automatically attach JWT to requests
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle expired or invalid JWTs
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            const isLoginRequest =
                error.config?.url?.includes("/auth/login");

            if (!isLoginRequest) {
                localStorage.removeItem("token");

                if (window.location.pathname !== "/login") {
                    window.location.assign("/login");
                }
            }
        }

        return Promise.reject(error);
    }
);

export default API;

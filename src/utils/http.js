import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_API;
export const httpClient = axios.create({
    baseURL: baseUrl,
});

const _send = async (method, path, data, config) => {
    // Create a request with axios
    const response = await httpClient.request({
        // Custom configs
        ...config,
        method,
        url: path,
        data,
    });
    return response.data;
};

const get = async (path, config) => {
    return await _send("get", path, null, config);
};

const post = async (path, data, config) => {
    return await _send("post", path, data, config);
};

const put = async (path, data, config) => {
    return await _send("put", path, data, config);
};

const patch = async (path, data, config) => {
    return await _send("patch", path, data, config);
};

const del = async (path, config) => {
    return await _send("delete", path, null, config);
};

const http = { get, post, put, patch, delete: del };

// Interceptor Request: Tự động gắn Access Token vào header
httpClient.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
        config.headers.set("Authorization", `Bearer ${accessToken}`);
    }
    return config;
});

// Biến quản lý trạng thái refresh
let isRefreshing = false;
let failedQueue = [];

// Hàm xử lý hàng đợi các request bị treo
const processQueue = (error) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve();
        }
    });
    failedQueue = [];
};

// Hàm gọi API refresh token
const refreshToken = async () => {
    try {
        const result = await axios.post(`${baseUrl}/auth/refresh`, {
            refresh_token: localStorage.getItem("refreshToken"),
        });

        const newAccessToken = result.data?.data?.access_token;
        const newRefreshToken = result.data?.data?.refresh_token;

        if (!newAccessToken) {
            throw new Error("Failed to refresh access token");
        }

        localStorage.setItem("accessToken", newAccessToken);
        if (newRefreshToken) {
            localStorage.setItem("refreshToken", newRefreshToken);
        }
        processQueue(null);
    } catch (error) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        processQueue(error);

        const expiredEvent = new CustomEvent("auth:session-expired", {
            cancelable: true,
        });
        const unhandled = window.dispatchEvent(expiredEvent);

        if (unhandled && window.location.pathname !== "/login") {
            window.location.replace("/login");
        }

        throw error;
    }
};

// Hàm quản lý việc lấy token mới
const getNewToken = async () => {
    if (!isRefreshing) {
        isRefreshing = true;
        try {
            await refreshToken();
        } finally {
            isRefreshing = false;
        }
        return;
    }
    return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
    });
};

// Interceptor Response: Bắt lỗi 401 và xử lý refresh token
httpClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const hasRefreshToken = Boolean(localStorage.getItem("refreshToken"));
        const shouldRenewToken =
            error.response?.status === 401 &&
            !originalRequest?._retry &&
            hasRefreshToken;

        if (shouldRenewToken) {
            originalRequest._retry = true;
            try {
                await getNewToken();
                return httpClient(originalRequest);
            } catch (refreshError) {
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    },
);

export default http;

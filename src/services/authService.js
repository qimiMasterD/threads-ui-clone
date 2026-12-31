import http from "@/utils/http";

const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";

export function getAccessToken() {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
}

/**
 * Persists JWT tokens using the exact keys read by src/utils/http.js interceptors.
 */
export function saveTokens({ accessToken, refreshToken }) {
    if (accessToken) {
        localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    }
    if (refreshToken) {
        localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    }
}

export function clearTokens() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/**
 * Authenticates via POST /auth/login and stores accessToken & refreshToken in localStorage.
 */
export async function login({ login: loginIdentifier, password }) {
    // Pass `_retry: true` so a 401 "Invalid credentials" response does not trigger
    // the refresh-token interceptor in http.js.
    const response = await http.post(
        "/auth/login",
        {
            login: loginIdentifier,
            password,
        },
        { _retry: true }
    );

    if (!response?.success || !response?.data) {
        throw new Error(response?.message || "Invalid credentials");
    }

    const { access_token, refresh_token } = response.data;

    saveTokens({
        accessToken: access_token,
        refreshToken: refresh_token,
    });

    return response.data;
}

/**
 * Registers a new user via POST /auth/register.
 * Sends `x-origin` so the verification link in the email points back to this app's `/verify-email`.
 */
export async function register({
    username,
    email,
    password,
    password_confirmation,
}) {
    const response = await http.post(
        "/auth/register",
        {
            username,
            email,
            password,
            password_confirmation,
        },
        {
            _retry: true,
            headers: {
                "x-origin": window.location.origin,
            },
        }
    );

    if (response?.success === false) {
        const error = new Error(response?.message || "Validation failed");
        error.errors = response?.errors;
        throw error;
    }

    return response;
}

/**
 * Sends a password reset link via POST /auth/forgot-password.
 * Sends `x-origin` so the reset link in the email points back to this app.
 */
export async function forgotPassword({ email }) {
    const response = await http.post(
        "/auth/forgot-password",
        { email },
        {
            _retry: true,
            headers: {
                "x-origin": window.location.origin,
            },
        }
    );

    if (response?.success === false) {
        const error = new Error(response?.message || "Validation failed");
        error.errors = response?.errors;
        throw error;
    }

    return response;
}

/**
 * Validates a password reset token via GET /auth/reset-password/validate?token=...
 * Returns `true` if the token is valid, `false` otherwise.
 */
export async function validateResetToken(token) {
    const response = await http.get("/auth/reset-password/validate", {
        params: { token },
        _retry: true,
    });
    return Boolean(response?.success && response?.data?.valid);
}

/**
 * Resets a user's password via POST /auth/reset-password.
 */
export async function resetPassword({
    token,
    password,
    password_confirmation,
}) {
    const response = await http.post(
        "/auth/reset-password",
        {
            token,
            password,
            password_confirmation,
        },
        { _retry: true }
    );

    if (response?.success === false) {
        const error = new Error(
            response?.message || "Failed to reset password"
        );
        error.errors = response?.errors;
        throw error;
    }

    return response;
}

/**
 * Verifies a user's email address via POST /auth/verify-email.
 */
export async function verifyEmail(token) {
    const response = await http.post(
        "/auth/verify-email",
        { token },
        { _retry: true }
    );

    if (response?.success === false) {
        throw new Error(
            response?.message || "This link has expired or is invalid."
        );
    }

    return response;
}

/**
 * Checks whether a username is available via POST /auth/validate/username.
 * Returns `true` if available, `false` if already taken.
 */
export async function validateUsername(username) {
    const response = await http.post(
        "/auth/validate/username",
        { username },
        { _retry: true }
    );
    return Boolean(response?.data?.available);
}

/**
 * Checks whether an email is available via POST /auth/validate/email.
 * Returns `true` if available, `false` if already taken.
 */
export async function validateEmail(email) {
    const response = await http.get(
        "/auth/validate/email",
        { email },
        { _retry: true }
    );
    return Boolean(response?.data?.available);
}

/**
 * Fetches the authenticated user's profile from GET /auth/user.
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function getCurrentUser() {
    const response = await http.get("/auth/user");

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to fetch current user");
    }

    const payload = response?.data ?? response;
    return payload?.user ?? payload;
}

const authService = {
    login,
    register,
    forgotPassword,
    validateResetToken,
    resetPassword,
    verifyEmail,
    validateUsername,
    validateEmail,
    getCurrentUser,
    getAccessToken,
    saveTokens,
    clearTokens,
};

export default authService;

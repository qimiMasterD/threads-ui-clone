import http from "@/utils/http";

/**
 * Mutes a user via POST /users/:id/mute.
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function muteUser(userId) {
    const response = await http.post(`/users/${userId}/mute`);

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to mute user");
    }

    return response;
}

/**
 * Restricts a user via POST /users/:id/restrict.
 * The Authorization Bearer header is attached automatically by http.js.
 */
export async function restrictUser(userId) {
    const response = await http.post(`/users/${userId}/restrict`);

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to restrict user");
    }

    return response;
}

/**
 * Blocks a user via POST /users/:id/block.
 * Supports an optional AbortSignal so the caller can cancel the in-flight request.
 */
export async function blockUser(userId, { signal } = {}) {
    const response = await http.post(`/users/${userId}/block`, null, {
        signal,
    });

    if (response?.success === false) {
        throw new Error(response?.message || "Failed to block user");
    }

    return response;
}

const userService = {
    muteUser,
    restrictUser,
    blockUser,
};

export default userService;

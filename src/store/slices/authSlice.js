import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "@/services/authService";
import { extractErrorMessage } from "@/utils/error";

/**
 * GET /auth/user — fetches the current user profile using the stored accessToken.
 */
export const fetchCurrentUser = createAsyncThunk(
    "auth/fetchCurrentUser",
    async (_, { rejectWithValue }) => {
        try {
            const user = await authService.getCurrentUser();
            return user;
        } catch (error) {
            if (error?.response?.status === 401) {
                authService.clearTokens();
            }
            return rejectWithValue(
                extractErrorMessage(error, "Failed to fetch user profile")
            );
        }
    }
);

/**
 * POST /auth/login -> save tokens -> GET /auth/user -> store user in Redux.
 * Rolls back tokens if fetching the current user fails.
 */
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (credentials, { rejectWithValue }) => {
        try {
            await authService.login(credentials);
        } catch (error) {
            return rejectWithValue(
                extractErrorMessage(error, "Invalid credentials")
            );
        }

        try {
            const user = await authService.getCurrentUser();
            return user;
        } catch (error) {
            authService.clearTokens();
            return rejectWithValue(
                extractErrorMessage(error, "Failed to load user data")
            );
        }
    }
);

const initialState = {
    currentUser: null,
    isAuthenticated: false,
    isLoading: false,
    isInitializing: Boolean(authService.getAccessToken()),
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCurrentUser(state, action) {
            state.currentUser = action.payload;
            state.isAuthenticated = Boolean(action.payload);
            state.error = null;
        },
        logout(state) {
            authService.clearTokens();
            state.currentUser = null;
            state.isAuthenticated = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // loginUser
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentUser = action.payload;
                state.isAuthenticated = true;
                state.isInitializing = false;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.currentUser = null;
                state.isAuthenticated = false;
                state.error = action.payload || "Invalid credentials";
            })
            // fetchCurrentUser
            .addCase(fetchCurrentUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentUser = action.payload;
                state.isAuthenticated = true;
                state.isInitializing = false;
                state.error = null;
            })
            .addCase(fetchCurrentUser.rejected, (state, action) => {
                state.isLoading = false;
                state.currentUser = null;
                state.isAuthenticated = false;
                state.isInitializing = false;
                state.error = action.payload || null;
            });
    },
});

export const { setCurrentUser, logout } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthInitializing = (state) => state.auth.isInitializing;

export default authSlice.reducer;

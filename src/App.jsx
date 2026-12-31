import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router";

import Home from "@/pages/Home";
import PostDetail from "@/pages/PostDetail";
import Embed from "@/pages/Embed";
import Login from "@/pages/Auth/Login";
import Register from "@/pages/Auth/Register";
import ForgotPassword from "@/pages/Auth/ForgotPassword";
import ResetPassword from "@/pages/Auth/ResetPassword";
import VerifyEmail from "@/pages/Auth/VerifyEmail";
import DefaultLayout from "@/layouts/DefaultLayout";
import AuthLayout from "@/layouts/AuthLayout";
import EmbedLayout from "@/layouts/EmbedLayout";
import AuthSessionListener from "@/components/AuthSessionListener";
import { Toaster } from "@/components/ui/toast";
import { fetchCurrentUser } from "@/store/slices/authSlice";

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchCurrentUser());
    }, [dispatch]);

    return (
        <Toaster>
            <Router>
                <AuthSessionListener />
                <Routes>
                    <Route element={<DefaultLayout />}>
                        <Route index element={<Home />} />
                        <Route
                            path="/:userId/post/:postId"
                            element={<PostDetail />}
                        />
                    </Route>

                    <Route element={<EmbedLayout />}>
                        <Route
                            path="/:username/post/:postId/embed"
                            element={<Embed />}
                        />
                    </Route>

                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route
                            path="/forgot-password"
                            element={<ForgotPassword />}
                        />
                        <Route
                            path="/reset-password"
                            element={<ResetPassword />}
                        />
                        <Route path="/verify-email" element={<VerifyEmail />} />
                    </Route>
                </Routes>
            </Router>
        </Toaster>
    );
}

export default App;

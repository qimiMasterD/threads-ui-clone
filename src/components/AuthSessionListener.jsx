import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import { logout } from "@/store/slices/authSlice";

function AuthSessionListener() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleSessionExpired = (event) => {
            event.preventDefault();
            dispatch(logout());
            if (location.pathname !== "/login") {
                navigate("/login", { replace: true });
            }
        };

        window.addEventListener("auth:session-expired", handleSessionExpired);
        return () => {
            window.removeEventListener(
                "auth:session-expired",
                handleSessionExpired
            );
        };
    }, [dispatch, navigate, location.pathname]);

    return null;
}

export default AuthSessionListener;

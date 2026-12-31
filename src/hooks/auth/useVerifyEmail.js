import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import authService from "@/services/authService";

const INVALID_LINK_MESSAGE = "This link has expired or is invalid.";

// Deduplicate in-flight verification calls per token so React StrictMode's
// double-mount in development does not consume a one-time token twice.
const inFlightVerifications = new Map();

function verifyTokenOnce(token) {
    if (!inFlightVerifications.has(token)) {
        const promise = authService.verifyEmail(token).finally(() => {
            inFlightVerifications.delete(token);
        });
        inFlightVerifications.set(token, promise);
    }
    return inFlightVerifications.get(token);
}

export function useVerifyEmail() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token")?.trim() || "";

    const [status, setStatus] = useState(token ? "verifying" : "error");
    const [errorMessage, setErrorMessage] = useState(
        token ? "" : INVALID_LINK_MESSAGE
    );

    useEffect(() => {
        if (!token) return;

        let isCancelled = false;

        verifyTokenOnce(token)
            .then(() => {
                if (isCancelled) return;
                navigate("/login", {
                    replace: true,
                    state: { verified: true },
                });
            })
            .catch(() => {
                if (isCancelled) return;
                setErrorMessage(INVALID_LINK_MESSAGE);
                setStatus("error");
            });

        return () => {
            isCancelled = true;
        };
    }, [token, navigate]);

    return {
        status,
        errorMessage,
    };
}

export default useVerifyEmail;

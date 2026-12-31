import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

export const loginSchema = yup.object({
    login: yup
        .string()
        .trim()
        .required("Email or username is required"),
    password: yup
        .string()
        .required("Password is required"),
});

const emailFieldSchema = yup
    .string()
    .trim()
    .required("Email is required")
    .email("Please enter a valid email address")
    .matches(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address"
    );

export const forgotPasswordSchema = yup.object({
    email: emailFieldSchema,
});

export const passwordFieldsSchema = {
    password: yup
        .string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters"),
    password_confirmation: yup
        .string()
        .required("Please confirm your password")
        .oneOf([yup.ref("password")], "Confirm password does not match"),
};

export const resetPasswordSchema = yup.object(passwordFieldsSchema);

export const registerSchema = yup.object({
    username: yup
        .string()
        .trim()
        .required("Username is required")
        .min(3, "Username must be 3–30 characters")
        .max(30, "Username must be 3–30 characters")
        .matches(
            /^[a-zA-Z0-9_-]+$/,
            "Only unaccented letters, numbers, '-' and '_'"
        ),
    email: emailFieldSchema,
    ...passwordFieldsSchema,
});

export const TAKEN_FIELD_MESSAGES = {
    username: "The username has already been taken.",
    email: "The email has already been taken.",
};

const baseRegisterResolver = yupResolver(registerSchema);

/**
 * Wraps Yup validation for the register form so known-taken usernames/emails
 * stay flagged across field blurs and submit attempts.
 */
export async function resolveRegisterForm(
    values,
    context,
    options,
    takenValues
) {
    const result = await baseRegisterResolver(values, context, options);
    const nextErrors = { ...result.errors };

    for (const field of ["username", "email"]) {
        const trimmed = values[field]?.trim();
        if (
            !nextErrors[field] &&
            trimmed &&
            takenValues?.[field]?.has(trimmed)
        ) {
            nextErrors[field] = {
                type: "server",
                message: TAKEN_FIELD_MESSAGES[field],
            };
        }
    }

    return {
        values: Object.keys(nextErrors).length > 0 ? {} : result.values,
        errors: nextErrors,
    };
}

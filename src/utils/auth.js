import api from "../services/axios.js";
import {
    getStoredDarkModePreference,
    setDarkModePreference
} from "./theme.js";
const INVALID_TOKEN_VALUES = new Set(["", "null", "undefined"]);

const normalizeToken = (token) => {
    if (token == null) return null;
    const value = String(token).trim();
    return INVALID_TOKEN_VALUES.has(value) ? null : value;
};

const parseStoredUser = (rawValue) => {
    if (!rawValue) return null;
    try {
        const parsed = JSON.parse(rawValue);
        return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_err) {
        return null;
    }
};

export const normalizeRole = (role) => {
    const roleValue = String(role || "").toLowerCase();
    if (roleValue === "user") return "student";
    return roleValue || null;
};

export function getAuth() {
    const token = normalizeToken(
        localStorage.getItem("token") || sessionStorage.getItem("token")
    );

    const user =
        parseStoredUser(localStorage.getItem("user")) ||
        parseStoredUser(sessionStorage.getItem("user"));

    if (!token) {
        return { token: null, user: null };
    }

    return { token, user };
}

export function getEnrollmentRoute(courseId) {
    const { token } = getAuth();
    const targetRoute = `/courses/${courseId}/enroll`;

    if (token) {
        return targetRoute;
    }

    return `/login?redirect=${encodeURIComponent(targetRoute)}`;
}

export function clearAuth() {
    localStorage.clear();
    sessionStorage.clear();
}

export async function logout() {
    const darkMode = getStoredDarkModePreference();

    try {
        // 2️⃣ Get JWT token
        const token = localStorage.getItem("token") || sessionStorage.getItem("token");

        // 3️⃣ Notify backend about logout
        if (token) {
            await api.post(
                "/api/auth/logout",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        contentType: "application/json"
                    }
                }
            );
        }

    } catch (error) {
        console.error("Logout API failed:", error);

    } finally {
        // Clear authentication data
        clearAuth();

        if (darkMode !== null) {
            setDarkModePreference(darkMode);
        }

        window.location.replace("/login");
    }
}


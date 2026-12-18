const parseThemeValue = (value) => {
    if (value === "true" || value === "dark") return true;
    if (value === "false" || value === "light") return false;
    return null;
};

export function getStoredDarkModePreference() {
    const values = [
        localStorage.getItem("darkMode"),
        sessionStorage.getItem("darkMode"),
        localStorage.getItem("theme"),
        sessionStorage.getItem("theme")
    ];

    for (const value of values) {
        const preference = parseThemeValue(value);
        if (preference !== null) return preference;
    }

    return null;
}

export function getDarkModePreference() {
    const preference = getStoredDarkModePreference();
    if (preference !== null) return preference;

    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

export function applyDarkModePreference(isDark) {
    document.documentElement.classList.toggle("dark", isDark);
}

export function setDarkModePreference(isDark) {
    const value = String(isDark);
    const theme = isDark ? "dark" : "light";

    localStorage.setItem("darkMode", value);
    sessionStorage.setItem("darkMode", value);
    localStorage.setItem("theme", theme);
    sessionStorage.setItem("theme", theme);
    applyDarkModePreference(isDark);
    window.dispatchEvent(new CustomEvent("darkModeChange", {
        detail: { darkMode: isDark }
    }));

    return isDark;
}

export function initializeDarkMode() {
    const storedPreference = getStoredDarkModePreference();
    const isDark = getDarkModePreference();

    applyDarkModePreference(isDark);

    if (storedPreference !== null) {
        const value = String(isDark);
        const theme = isDark ? "dark" : "light";
        localStorage.setItem("darkMode", value);
        sessionStorage.setItem("darkMode", value);
        localStorage.setItem("theme", theme);
        sessionStorage.setItem("theme", theme);
    }

    return isDark;
}

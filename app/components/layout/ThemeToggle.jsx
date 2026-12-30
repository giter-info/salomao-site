"use client";
import { useCallback, useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

function subscribe(callback) {
    if (typeof window === "undefined") return () => {};
    const observer = new MutationObserver(callback);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("storage", callback);
    return () => {
        observer.disconnect();
        window.removeEventListener("storage", callback);
    };
}

function getSnapshot() {
    if (typeof document === "undefined") return false;
    return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
    return false;
}

export default function ThemeToggle({ className = "" }) {
    const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const toggle = useCallback(() => {
        const nextDark = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", nextDark);
        try {
            localStorage.setItem("theme", nextDark ? "dark" : "light");
        } catch {
            // Ignorar se localStorage estiver bloqueado
        }
    }, []);

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            aria-pressed={isDark}
            title={isDark ? "Modo claro" : "Modo escuro"}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full border border-brand-green/25 dark:border-brand-gold/40 text-brand-green dark:text-brand-gold-light hover:bg-brand-green/5 dark:hover:bg-brand-gold/15 transition-colors ${className}`}
        >
            {isDark ? <FaSun aria-hidden="true" size={16} /> : <FaMoon aria-hidden="true" size={16} />}
        </button>
    );
}

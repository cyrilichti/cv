import { resolveTheme, THEME_STORAGE_KEY } from "../hooks/theme";

export function bindCvActions(toolbar: HTMLElement) {
    const print = toolbar.querySelector<HTMLButtonElement>("[data-print-cv]");
    const copy = toolbar.querySelector<HTMLButtonElement>("[data-copy-cv]");
    const feedback = toolbar.querySelector<HTMLElement>("[data-copy-feedback]");
    if (!print || !copy || !feedback) return;

    const listeners = new AbortController();
    const options = { signal: listeners.signal };

    print.addEventListener("click", () => window.print(), options);
    copy.addEventListener("click", async () => {
        let copied = false;
        try {
            await navigator.clipboard.writeText(window.location.href);
            copied = true;
        } catch {
            // Clipboard access may be unavailable or denied.
        }
        feedback.classList.remove("sr-only");
        feedback.classList.toggle("text-cv-accent", copied);
        feedback.classList.toggle("text-cv-action-error", !copied);
        feedback.textContent = copied
            ? "Lien copié."
            : "Copie impossible. Copiez l’adresse dans la barre du navigateur.";
    }, options);

    const themeButton = toolbar.querySelector<HTMLButtonElement>("[data-toggle-theme]");
    if (themeButton) {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const root = document.documentElement;
        const lightIcon = themeButton.querySelector('[data-theme-icon="light"]');
        const darkIcon = themeButton.querySelector('[data-theme-icon="dark"]');
        const currentTheme = () => resolveTheme(root.getAttribute("data-theme"), media.matches);

        const syncThemeButton = () => {
            const dark = currentTheme() === "dark";
            const label = dark ? "Activer le thème clair" : "Activer le thème sombre";
            themeButton.setAttribute("aria-label", label);
            themeButton.setAttribute("title", label);
            lightIcon?.classList.toggle("hidden", !dark);
            darkIcon?.classList.toggle("hidden", dark);
        };

        media.addEventListener("change", syncThemeButton, options);
        themeButton.addEventListener("click", () => {
            const nextTheme = currentTheme() === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", nextTheme);
            syncThemeButton();
            try {
                window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
            } catch {
                // Storage may be unavailable while the current theme is still usable.
            }
        }, options);
        syncThemeButton();
    }

    toolbar.hidden = false;
    return () => listeners.abort();
}

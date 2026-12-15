import { useEffect, useState } from "react";
import { CopyIcon, Moon, PrinterIcon, Sun } from "lucide-react";
import type { Theme } from "../hooks/theme";

const buttonClassName = "inline-flex min-h-11 items-center gap-2 rounded-md border border-cv-border bg-cv-paper px-3 py-2 text-sm font-medium text-cv-accent shadow-sm hover:bg-cv-chip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cv-accent";

type CvActionsProps = {
    themeControl?: { theme: Theme; toggleTheme: () => void };
};

function CvActions({ themeControl }: CvActionsProps) {
    const [copyFeedback, setCopyFeedback] = useState<"success" | "error" | null>(null);

    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const ThemeIcon = themeControl?.theme === "dark" ? Sun : Moon;
    const themeLabel = themeControl?.theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre";

    async function copyLink() {
        if (!navigator.clipboard?.writeText) {
            setCopyFeedback("error");
            return;
        }

        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopyFeedback("success");
        } catch {
            setCopyFeedback("error");
        }
    }

    if (!mounted) return null;

    return (
        <div className="print:hidden mx-auto mb-3 flex max-w-[210mm] flex-wrap items-center justify-end gap-2" role="group" aria-label="Actions du CV">
            <button
                onClick={() => window.print()}
                className={buttonClassName}
                type="button"
            >
                <PrinterIcon className="h-4 w-4" aria-hidden="true" />
                Imprimer le CV
            </button>
            <button
                onClick={copyLink}
                className={buttonClassName}
                type="button"
            >
                <CopyIcon className="h-4 w-4" aria-hidden="true" />
                Copier le lien
            </button>
            {themeControl && (
                <button
                    className={buttonClassName}
                    onClick={themeControl.toggleTheme}
                    aria-label={themeLabel}
                    title={themeLabel}
                    type="button"
                >
                    <ThemeIcon className="h-4 w-4" aria-hidden="true" />
                </button>
            )}
            <span
                className={copyFeedback
                    ? `basis-full text-right text-sm ${copyFeedback === "error" ? "text-cv-action-error" : "text-cv-accent"}`
                    : "sr-only"}
                role={copyFeedback === "error" ? "alert" : "status"}
                aria-live={copyFeedback === "error" ? "assertive" : "polite"}
                aria-atomic="true"
            >
                {copyFeedback === "success"
                    ? "Lien copié."
                    : copyFeedback === "error"
                      ? "Copie impossible. Copiez l’adresse dans la barre du navigateur."
                      : ""}
            </span>
        </div>
    );
}

export default CvActions;

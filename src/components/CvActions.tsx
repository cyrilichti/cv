import { useEffect, useRef } from "react";
import { CopyIcon, Moon, PrinterIcon, Sun } from "lucide-react";
import { bindCvActions } from "./bindCvActions";

const buttonClassName = "inline-flex min-h-11 items-center gap-2 rounded-md border border-cv-border bg-cv-paper px-3 py-2 text-sm font-medium text-cv-accent shadow-sm hover:bg-cv-chip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cv-accent";

function CvActions({ showTheme = false }: { showTheme?: boolean }) {
    const toolbar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (toolbar.current) return bindCvActions(toolbar.current);
    }, []);

    return (
        <div
            ref={toolbar}
            data-cv-actions=""
            hidden
            className="print:hidden mx-auto mb-3 flex max-w-[210mm] flex-wrap items-center justify-end gap-2"
            role="group"
            aria-label="Actions du CV"
        >
            <button data-print-cv className={buttonClassName} type="button">
                <PrinterIcon className="h-4 w-4" aria-hidden="true" />
                Imprimer le CV
            </button>
            <button data-copy-cv className={buttonClassName} type="button">
                <CopyIcon className="h-4 w-4" aria-hidden="true" />
                Copier le lien
            </button>
            {showTheme && (
                <button data-toggle-theme className={buttonClassName} type="button" aria-label="Activer le thème sombre">
                    <Sun data-theme-icon="light" className="hidden h-4 w-4" aria-hidden="true" />
                    <Moon data-theme-icon="dark" className="h-4 w-4" aria-hidden="true" />
                </button>
            )}
            <span data-copy-feedback className="sr-only basis-full text-right text-sm" role="status" aria-atomic="true" />
        </div>
    );
}

export default CvActions;

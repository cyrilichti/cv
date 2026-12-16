import "./index.css";
import { bindCvActions } from "./components/bindCvActions";

if (import.meta.env.DEV) {
    void import("./entry-dev");
} else {
    const toolbar = document.querySelector<HTMLElement>("[data-cv-actions]");
    if (toolbar) bindCvActions(toolbar);
}

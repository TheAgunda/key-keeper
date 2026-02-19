import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "./app";
import { ThemeProvider } from "./context/ThemeContext";
const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(
    <ThemeProvider>
        <App />
    </ThemeProvider>
);
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/barlow/latin-300.css";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource/barlow/latin-800.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

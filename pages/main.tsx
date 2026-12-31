import { createRoot } from "react-dom/client";
import { EntreApp } from "@/components/entre/entre-app";
import "@/styles.css";

const root = document.getElementById("root");
if (root) createRoot(root).render(<EntreApp />);

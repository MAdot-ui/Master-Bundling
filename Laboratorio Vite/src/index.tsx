import { createRoot } from "react-dom/client";
import { HelloComponent } from "./hello";
import env from "./env-config";

const root = createRoot(document.getElementById("root"));

console.log("VITE_MENSAJE:", env.VITE_MENSAJE);

root.render(<HelloComponent />);

import React from "react";
import { createRoot } from "react-dom/client";
import logo from "./content/logo.png";
import "./mystyles.scss";

const App: React.FC = () => {
  return (
    <div>
      <h1>Hola Mundo</h1>
      <img src={logo} style={{ width: 200 }} />
    </div>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<App />);

console.log(`Api base: ${process.env.API_BASE}`);

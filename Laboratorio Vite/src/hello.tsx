import { FC, useEffect, useRef } from "react";
import styles from "./hello.module.css";

export const HelloComponent: FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const h1Element = document.createElement("h1");
    h1Element.className = styles.title;
    h1Element.textContent = "Hola desde DOM API";
    containerRef.current.appendChild(h1Element);
  }, []);

  return <div ref={containerRef} />;
};

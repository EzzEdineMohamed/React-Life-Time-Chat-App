import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ToastProvider } from "@heroui/react";
createRoot(document.getElementById("root")).render(
  <div className="">
    <ToastProvider placement="top end"/>
    <App />
  </div>,
);

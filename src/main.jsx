import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppContext from "./context/AppContext.jsx";
import "./main.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AppContext>
      <App />
    </AppContext>
  </BrowserRouter>
);

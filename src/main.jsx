import { createRoot } from "react-dom/client";
import "@fontsource-variable/roboto";
import App from "./App.jsx";
import "./styles.css";

// Links to the 2019 site looked like /#/about. Send them to the matching section.
const oldRoutes = {
  "#/about": "#experience",
  "#/skills": "#skills",
  "#/portafolio": "#projects",
  "#/contact": "#contact",
};
const target = oldRoutes[window.location.hash.replace(/\/$/, "")];
if (target) window.history.replaceState(null, "", target);

createRoot(document.getElementById("root")).render(<App />);

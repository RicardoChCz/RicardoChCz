import { createRoot } from "react-dom/client";
import "@fontsource-variable/roboto";
import App from "./App.jsx";
import "./styles.css";

// Links to the 2019 site looked like /#/about. Send them to the matching section.
const oldRoutes = {
  "#/about": "#experience",
  "#/skills": "#skills",
  "#/contact": "#contact",
};
const oldHash = window.location.hash.replace(/\/$/, "");
if (oldHash === "#/portafolio") window.location.replace("projects/");
const target = oldRoutes[oldHash];
if (target) window.history.replaceState(null, "", target);

createRoot(document.getElementById("root")).render(<App />);

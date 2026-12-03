// Starting point for the project case-study pages (TTRWebsite, DriverVehicles)
import React from "react";
import ReactDOM from "react-dom/client";
import ProjectPage from "./components/ProjectPage.jsx";
import { portfolioCards } from "./data/portfolioCards.js";
import { projectPages } from "./data/projectPages.js";
import "./index.css";
import { startAnalytics } from "./analytics.js";

startAnalytics();

const root = document.getElementById("root");
const link = root.dataset.project;
const card = portfolioCards.find((c) => c.link === link);

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <ProjectPage card={card} page={projectPages[link]} />
  </React.StrictMode>
);

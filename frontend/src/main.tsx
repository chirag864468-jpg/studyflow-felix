import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import StudyFlowApp from "./studyflow/App";
import "./styles.css";

const isStudyFlow = window.location.pathname.startsWith("/studyflow");
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>{isStudyFlow ? <StudyFlowApp /> : <App />}</React.StrictMode>
);

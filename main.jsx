
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import EmployeeDetails from "./EmployeeDetails";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />

      <Route
        path="/employee/:id"
        element={<EmployeeDetails />}
      />
    </Routes>
  </BrowserRouter>
);

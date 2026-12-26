import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import Welcome from "./components/Welcome";
import User from "./components/User";
import Admin from "./components/Admin";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/home" element={<Welcome />} />
      <Route path="/user" element={<User />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  </BrowserRouter>
);

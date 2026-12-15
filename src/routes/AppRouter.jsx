import React from "react";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../features/auth/pages/Login";
import Overview from "../features/dashboard/pages/Overview";
import CrowdEntries from "../features/crowd-entries/pages/CrowdEntries";

import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Overview />} />

          <Route path="/crowd-entries" element={<CrowdEntries />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;

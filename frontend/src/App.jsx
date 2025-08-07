import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import UploadEvidence from "./pages/UploadEvidence";
import ViewEvidence from "./pages/ViewEvidence";
import AdminDashboard from "./pages/AdminDashboard";
import LogsViewer from "./pages/LogsViewer";
import MonthlyReport from "./pages/MonthlyReport";
import SearchEvidence from "./pages/SearchEvidence";
import Login from "./components/Login";

const ProtectedRoute = ({ children }) => {
  const { token, account } = useAuth();
  if (!token || !account) return <Navigate to="/login" replace />;
  return children;
};

const App = () => {
  const { account, role } = useAuth();

  return (
    <Router>
      <Routes>
        {/* 🔐 Public Route */}
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Navigate to={role === "admin" ? "/admin" : "/upload"} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <UploadEvidence />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              {role === "admin" ? <AdminDashboard /> : <Navigate to="/" />}
            </ProtectedRoute>
          }
        />

        <Route
          path="/view"
          element={
            <ProtectedRoute>
              <ViewEvidence />
            </ProtectedRoute>
          }
        />

        <Route
          path="/logs"
          element={
            <ProtectedRoute>
              <LogsViewer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <MonthlyReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <SearchEvidence />
            </ProtectedRoute>
          }
        />

        {/* Catch-all: redirect unknown paths to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;

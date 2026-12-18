
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Cardio from "./pages/Cardio";
import BodyMetrics from "./pages/BodyMetrics";
import Grip from "./pages/Grip";
import Reports from "./pages/Reports";
import Guide from "./pages/Guide";

import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/cardio" element={<Cardio />} />
        <Route path="/metrics" element={<BodyMetrics />} />
        <Route path="/grip" element={<Grip />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/guide" element={<Guide />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

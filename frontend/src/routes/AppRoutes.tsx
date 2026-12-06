import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../components/layout/Layout";

import Dashboard from "../pages/Dashboard/Dashboard";
import Upload from "../pages/Upload/Upload";
import Analytics from "../pages/Analytics/Analytics";
import History from "../pages/History/History";
import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";
import About from "../pages/About/About";
import Admin from "../pages/Admin/Admin";
import NotFound from "../pages/NotFound/NotFound";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          
          {/* Main Dashboard */}
          <Route path="/" element={<Dashboard />} />

          {/* AI Image Detection */}
          <Route path="/upload" element={<Upload />} />

          {/* Data Visualization */}
          <Route path="/analytics" element={<Analytics />} />

          {/* Detection Records */}
          <Route path="/history" element={<History />} />

          {/* Reports & Export */}
          <Route path="/reports" element={<Reports />} />

          {/* Application Settings */}
          <Route path="/settings" element={<Settings />} />

          {/* Project Information */}
          <Route path="/about" element={<About />} />

          {/* Authority Response Console */}
          <Route path="/admin" element={<Admin />} />

          {/* Invalid Route */}
          <Route path="*" element={<NotFound />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
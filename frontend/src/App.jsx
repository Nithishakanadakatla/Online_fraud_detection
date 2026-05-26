import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import FraudDetection from './pages/FraudDetection';
import Analytics from './pages/Analytics';
import ModelInsights from './pages/ModelInsights';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="predict" element={<FraudDetection />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="insights" element={<ModelInsights />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

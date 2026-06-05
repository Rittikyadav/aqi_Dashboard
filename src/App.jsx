import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import AIInsights from "./pages/AIInsights";
import AlarmCenter from "./pages/AlarmCenter";
import HealthRisk from "./pages/HealthRisk";
import DeviceNetwork from "./pages/DeviceNetwork";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import DigitalTwin from "./pages/DigitalTwin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/ai-insights" element={<AIInsights />} />
      <Route path="/alarm-center" element={<AlarmCenter />} />
      <Route path="/health-risk" element={<HealthRisk />} />
      <Route path="/device-network" element={<DeviceNetwork />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/digital-twin" element={<DigitalTwin />} />
    </Routes>
  );
}

export default App;

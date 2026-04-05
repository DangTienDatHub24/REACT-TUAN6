  import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import Orders from "./components/Orders";
import Settings from "./components/Settings";

function App() {
  return (
    <BrowserRouter>
  

<Routes>
  <Route path="/" element={<Navigate to="/dashboard" />} />

  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="profile" element={<Profile />} />
    <Route path="orders" element={<Orders />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>
    </BrowserRouter>
  );
}

export default App;
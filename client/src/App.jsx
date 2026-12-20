import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import SearchPage from "./pages/SearchPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import UserSettingsPage from "./pages/UserSettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <header className="topbar">
        <NavLink to="/" className="brand">
          Flavor Finder
        </NavLink>
        <nav className="nav-pills" aria-label="Main Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-pill ${isActive ? "active" : ""}`}>
            Dashboard
          </NavLink>
          <NavLink to="/search" className={({ isActive }) => `nav-pill ${isActive ? "active" : ""}`}>
            Search
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `nav-pill ${isActive ? "active" : ""}`}>
            User / Settings
          </NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/recipe/:id" element={<RecipeDetailPage />} />
        <Route path="/settings" element={<UserSettingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
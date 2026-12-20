import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import SearchPage from "./pages/SearchPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import UserSettingsPage from "./pages/UserSettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <nav aria-label="Primary">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/recipe/1">Recipe Detail</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/recipe/:id" element={<RecipeDetailPage />} />
          <Route path="/settings" element={<UserSettingsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

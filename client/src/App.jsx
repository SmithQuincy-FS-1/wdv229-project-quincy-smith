import { Link, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import SearchPage from './pages/SearchPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import UserSettingsPage from './pages/UserSettingsPage';
import './App.css';

export default function App() {
  return (
    <div className="app-shell">
      <header className="top-nav">
        <Link to="/" className="brand-group">
          <span className="brand-badge">Q</span>
          <span>Recipe Hub</span>
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/settings">User / Settings</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/recipe/:slug" element={<RecipeDetailPage />} />
          <Route path="/settings" element={<UserSettingsPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <span>Milestone 3 Recipe App</span>
        <div className="footer-links">
          <a href="#facebook">Facebook</a>
          <a href="#instagram">Instagram</a>
          <a href="#twitter">Twitter</a>
          <a href="#tiktok">TikTok</a>
        </div>
      </footer>
    </div>
  );
}
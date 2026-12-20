import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SETTINGS_KEY = "flavorFinderSettings";
const BOOKMARKS_KEY = "flavorFinderBookmarks";

export default function UserSettingsPage() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved
      ? JSON.parse(saved)
      : {
          notifications: true,
          metricUnits: false,
          darkTheme: false,
          defaultVegetarian: false,
        };
  });

  const [bookmarks, setBookmarks] = useState(() =>
    JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]")
  );

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    document.body.dataset.theme = settings.darkTheme ? "dark" : "light";
  }, [settings]);

  const toggle = (key) => setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

  const removeBookmark = (idMeal) => {
    const next = bookmarks.filter((m) => m.idMeal !== idMeal);
    setBookmarks(next);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  };

  const rows = [
    ["notifications", "Notifications", "Meal reminders and updates"],
    ["metricUnits", "Measurement Units", "Prefer metric weights and measures"],
    ["darkTheme", "App Theme", "Switch between light and dark Material surfaces"],
    ["defaultVegetarian", "Default to Vegetarian", "Pre-select Vegetarian on Search"],
  ];

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1>User / Settings</h1>
          <p className="muted">Preferences and bookmarked recipes</p>
        </div>
      </div>

      <section className="settings-card">
        {rows.map(([key, label, desc]) => (
          <div className="setting-row" key={key}>
            <div>
              <strong>{label}</strong>
              <p className="muted">{desc}</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={Boolean(settings[key])}
                onChange={() => toggle(key)}
              />
              <span className="switch-track" />
            </label>
          </div>
        ))}
      </section>

      <h2 className="section-title">Bookmarked Recipes</h2>
      {bookmarks.length === 0 ? (
        <p className="muted">No saved recipes yet. Open any meal and tap Bookmark Recipe.</p>
      ) : (
        <section className="cards-grid">
          {bookmarks.map((meal) => (
            <article key={meal.idMeal} className="recipe-card">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <div className="recipe-card-body">
                <h3>{meal.strMeal}</h3>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <Link to={`/recipe/${meal.idMeal}`} className="btn-pill tonal">
                    Open
                  </Link>
                  <button
                    type="button"
                    className="btn-pill outline"
                    onClick={() => removeBookmark(meal.idMeal)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
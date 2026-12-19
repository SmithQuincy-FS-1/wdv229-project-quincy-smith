import { useEffect, useState } from "react";
import axios from "axios";

export default function UserSettingsPage() {
  const [favorites, setFavorites] = useState([]);
  const [settings, setSettings] = useState({
    name: "Quincy",
    dietaryFilters: ["Vegetarian"],
    notifications: true,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [favsRes, settingsRes] = await Promise.all([
          axios.get("http://localhost:5001/api/favorites"),
          axios.get("http://localhost:5001/api/settings"),
        ]);
        setFavorites(favsRes.data);
        setSettings(settingsRes.data);
      } catch (error) {
        console.error("Error fetching data from server:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  async function handleRemoveFavorite(idMeal) {
    try {
      const res = await axios.delete(`http://localhost:5001/api/favorites/${idMeal}`);
      setFavorites(res.data);
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  }

  if (loading) {
    return <main><p>Loading settings and favorites...</p></main>;
  }

  return (
    <main style={{ padding: "1.5rem" }}>
      <h1>User Settings</h1>

      {/* Profile Section */}
      <section style={{ marginBottom: "2rem", borderBottom: "1px solid #333", paddingBottom: "1.5rem" }}>
        <h2>Profile: {settings.name}</h2>
        <p>Current Diet: {settings.dietaryFilters.join(", ")}</p>
        <p>Notifications: {settings.notifications ? "Enabled" : "Disabled"}</p>
      </section>

      {/* Favorites Section */}
      <section>
        <h2>⭐ Saved Favorites ({favorites.length})</h2>
        {favorites.length === 0 ? (
          <p>You haven't saved any recipes yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {favorites.map((fav) => (
              <li
                key={fav.idMeal}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.75rem",
                  marginBottom: "0.5rem",
                  background: "#1e1e1e",
                  borderRadius: "6px",
                  border: "1px solid #333",
                }}
              >
                <span>{fav.strMeal}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveFavorite(fav.idMeal)}
                  style={{
                    background: "#ff4d4d",
                    color: "white",
                    border: "none",
                    padding: "0.3rem 0.6rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
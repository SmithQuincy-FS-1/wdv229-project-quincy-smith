import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const BOOKMARKS_KEY = "flavorFinderBookmarks";

export default function RecipeDetailPage() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    axios
      .get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => {
        const found = res.data.meals?.[0] || null;
        setMeal(found);
        if (found) {
          const saved = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]");
          setIsSaved(saved.some((item) => item.idMeal === found.idMeal));
        }
      });
  }, [id]);

  if (!meal) {
    return (
      <main className="page">
        <p className="muted">Loading recipe details...</p>
      </main>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push(`${measure || ""} ${name}`.trim());
    }
  }

  const toggleSaved = () => {
    const saved = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]");
    const exists = saved.some((item) => item.idMeal === meal.idMeal);
    const next = exists
      ? saved.filter((item) => item.idMeal !== meal.idMeal)
      : [
          ...saved,
          { idMeal: meal.idMeal, strMeal: meal.strMeal, strMealThumb: meal.strMealThumb },
        ];
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
    setIsSaved(!exists);
  };

  return (
    <main className="page">
      <div className="page-header">
        <Link to="/search" className="btn-pill outline">
          Back to Search
        </Link>
        <button type="button" className="btn-pill" onClick={toggleSaved}>
          {isSaved ? "Saved in Favorites" : "Bookmark Recipe"}
        </button>
      </div>

      <section className="detail-hero">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h1>{meal.strMeal}</h1>
        <p className="muted">
          {meal.strCategory} · {meal.strArea}
        </p>
      </section>

      <section className="detail-grid">
        <div className="panel">
          <h2>Ingredients</h2>
          <ul className="checklist">
            {ingredients.map((line, idx) => (
              <li key={idx}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(checkedItems[idx])}
                    onChange={() =>
                      setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                  />
                  <span className={checkedItems[idx] ? "checked-label" : ""}>{line}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2>Instructions</h2>
          <p style={{ whiteSpace: "pre-line", marginTop: "12px" }}>{meal.strInstructions}</p>
        </div>
      </section>

      <section className="video-box">
        <div>
          <h3>Video Tutorial</h3>
          <p className="muted">Embedded video tutorial placeholder & walkthrough link</p>
        </div>
        {meal.strYoutube ? (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="btn-pill tonal"
          >
            Watch on YouTube
          </a>
        ) : (
          <span className="btn-pill outline">No Video Available</span>
        )}
      </section>
    </main>
  );
}
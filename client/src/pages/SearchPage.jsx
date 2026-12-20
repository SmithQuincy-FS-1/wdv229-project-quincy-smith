import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

const CHIPS = ["All", "Vegetarian", "Chicken", "Seafood", "Pasta", "Beef"];

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const savedSettings = JSON.parse(localStorage.getItem("flavorFinderSettings") || "{}");
  const initialQuery = searchParams.get("q") ?? (savedSettings.defaultVegetarian ? "Vegetarian" : "");

  const [query, setQuery] = useState(initialQuery);
  const [activeChip, setActiveChip] = useState(initialQuery || "All");
  const [meals, setMeals] = useState([]);

  const loadMeals = (term) => {
    axios
      .get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`)
      .then((res) => setMeals(res.data.meals || []));
  };

  useEffect(() => {
    loadMeals(initialQuery);
  }, [initialQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveChip(query || "All");
    loadMeals(query);
  };

  const handleChip = (chip) => {
    const nextTerm = chip === "All" ? "" : chip;
    setActiveChip(chip);
    setQuery(nextTerm);
    loadMeals(nextTerm);
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1>Search Recipes</h1>
          <p className="muted">Filter by keyword or dietary category</p>
        </div>
      </div>

      <form className="search-pill" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search dishes (e.g., Lamb, Pasta, Soup)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn-pill">
          Search
        </button>
      </form>

      <div className="chip-row">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            className={`chip-pill ${activeChip === chip ? "active" : ""}`}
            onClick={() => handleChip(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      <section className="cards-grid">
        {meals.map((meal) => (
          <article key={meal.idMeal} className="recipe-card">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <div className="recipe-card-body">
              <h3>{meal.strMeal}</h3>
              <p className="muted">
                {meal.strCategory} · {meal.strArea}
              </p>
              <Link to={`/recipe/${meal.idMeal}`} className="btn-pill tonal">
                View Recipe
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
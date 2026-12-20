import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function DashboardPage() {
  const [featured, setFeatured] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/random.php")
      .then((res) => setFeatured(res.data.meals?.[0] || null));

    axios
      .get("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((res) => setCategories(res.data.categories?.slice(0, 6) || []));
  }, []);

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Trending meal picks and categories from TheMealDB</p>
        </div>
        <Link to="/search" className="btn-pill tonal">
          Browse All Recipes
        </Link>
      </div>

      {featured && (
        <section className="hero-card">
          <img src={featured.strMealThumb} alt={featured.strMeal} />
          <div className="hero-body">
            <span className="muted">Recipe of the Day</span>
            <h2>{featured.strMeal}</h2>
            <p className="muted">
              {featured.strCategory} · {featured.strArea}
            </p>
            <div>
              <Link to={`/recipe/${featured.idMeal}`} className="btn-pill">
                Open Recipe Details
              </Link>
            </div>
          </div>
        </section>
      )}

      <h2 className="section-title">Popular Categories</h2>
      <section className="cards-grid">
        {categories.map((cat) => (
          <article key={cat.idCategory} className="recipe-card">
            <img src={cat.strCategoryThumb} alt={cat.strCategory} />
            <div className="recipe-card-body">
              <h3>{cat.strCategory}</h3>
              <Link
                to={`/search?q=${encodeURIComponent(cat.strCategory)}`}
                className="btn-pill tonal"
              >
                Explore {cat.strCategory}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const DIETARY_FILTERS = ['All', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Keto'];

const RECIPES = [
  {
    slug: 'garlic-herb-lamb-chops',
    title: 'Garlic Herb Lamb Chops',
    diet: 'Keto',
    time: '25 min',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&q=80',
  },
  {
    slug: 'crispy-chickpeas-herb-bowl',
    title: 'Crispy Chickpeas & Herb Bowl',
    diet: 'Vegetarian',
    time: '15 min',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=80',
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [selectedDiet, setSelectedDiet] = useState('All');

  const results = useMemo(() => {
    return RECIPES.filter((recipe) => {
      const matchesDiet = selectedDiet === 'All' || recipe.diet === selectedDiet;
      const matchesQuery = recipe.title.toLowerCase().includes(query.trim().toLowerCase());
      return matchesDiet && matchesQuery;
    });
  }, [query, selectedDiet]);

  return (
    <section>
      <h1 className="page-title">Search</h1>

      <div className="card">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes..."
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '10px',
            border: '1px solid #d4d4d8',
            fontSize: '0.95rem',
          }}
        />

        <div className="chip-row">
          {DIETARY_FILTERS.map((diet) => (
            <button
              key={diet}
              type="button"
              className="pill-btn"
              onClick={() => setSelectedDiet(diet)}
              style={
                selectedDiet === diet
                  ? { background: '#18181b', color: '#ffffff', borderColor: '#18181b' }
                  : undefined
              }
            >
              {diet}
            </button>
          ))}
        </div>
      </div>

      <div className="recipe-list">
        {results.map((recipe) => (
          <Link
            key={recipe.slug}
            to={`/recipe/${recipe.slug}`}
            className="recipe-card"
          >
            <img src={recipe.image} alt={recipe.title} />
            <div>
              <strong>{recipe.title}</strong>
              <p className="recipe-meta">
                {recipe.diet} - {recipe.time}
              </p>
            </div>
          </Link>
        ))}

        {results.length === 0 && (
          <div className="card">
            <p className="recipe-meta" style={{ margin: 0 }}>
              No recipes matched that search.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
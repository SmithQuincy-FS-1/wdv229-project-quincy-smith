import { Link } from 'react-router-dom';

const DIETARY_TAGS = ['Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Keto'];

const FEATURED_RECIPES = [
  {
    slug: 'garlic-herb-lamb-chops',
    title: 'Garlic Herb Lamb Chops',
    meta: 'Keto - 25 min',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&q=80',
  },
  {
    slug: 'crispy-chickpeas-herb-bowl',
    title: 'Crispy Chickpeas & Herb Bowl',
    meta: 'Vegetarian - 15 min',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=80',
  },
];

export default function DashboardPage() {
  return (
    <section>
      <h1 className="page-title">Home</h1>

      <div className="card">
        <div className="profile-header">
          <strong>Quincy</strong>
          <Link to="/settings" className="pill-btn">
            Edit
          </Link>
        </div>
        <div className="chip-row">
          {DIETARY_TAGS.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="recipe-list">
        {FEATURED_RECIPES.map((recipe) => (
          <Link
            key={recipe.slug}
            to={`/recipe/${recipe.slug}`}
            className="recipe-card"
          >
            <img src={recipe.image} alt={recipe.title} />
            <div>
              <strong>{recipe.title}</strong>
              <p className="recipe-meta">{recipe.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
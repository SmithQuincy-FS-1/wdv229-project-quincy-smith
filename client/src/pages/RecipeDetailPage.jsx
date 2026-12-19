import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const RECIPE_DATA = {
  'garlic-herb-lamb-chops': {
    idMeal: 'garlic-herb-lamb-chops',
    title: 'Garlic Herb Lamb Chops',
    meta: 'Keto - 25 min',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    ingredients: [
      '8 rib or loin lamb chops (about 1.5-2 lbs total)',
      '3-4 cloves garlic, finely minced',
      '1-2 tsp fresh rosemary, finely chopped',
      '1-2 tsp fresh thyme, finely chopped',
      '2 tbsp olive oil',
      '1 tbsp lemon juice or zest',
      'Kosher salt & freshly cracked black pepper',
    ],
    instructions: [
      'Pat the lamb chops dry, coat with olive oil, and season with salt and pepper.',
      'Sear in a hot skillet over medium-high heat until browned on both sides.',
      'Spoon melted herb butter and pan juices over the chops, then add lemon juice.',
      'Rest for 5 minutes before serving.',
    ],
  },
  'crispy-chickpeas-herb-bowl': {
    idMeal: 'crispy-chickpeas-herb-bowl',
    title: 'Crispy Chickpeas & Herb Bowl',
    meta: 'Vegetarian - 15 min',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    ingredients: [
      '1 can chickpeas, drained and patted dry',
      'Fresh herbs (parsley, cilantro, or mint)',
      'Greens, grains, or roasted veggies for the base',
      'Olive oil, cumin, salt, and pepper',
    ],
    instructions: [
      'Toss chickpeas with oil and spices, then crisp in a skillet or air fryer.',
      'Layer over your bowl base and finish with fresh herbs.',
    ],
  },
};

export default function RecipeDetailPage() {
  const { slug } = useParams();
  const recipe = RECIPE_DATA[slug] || RECIPE_DATA['garlic-herb-lamb-chops'];
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSaveFavorite() {
    setSaving(true);
    setStatus('');
    try {
      await axios.post('http://localhost:5001/api/favorites', {
        idMeal: recipe.idMeal,
        strMeal: recipe.title,
        meta: recipe.meta,
        image: recipe.image,
      });
      setStatus('Saved to favorites!');
    } catch (err) {
      const code = err.response?.status;
      setStatus(code ? `Save failed (${code})` : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <div className="chip-row" style={{ marginTop: 0, marginBottom: 14 }}>
        <Link to="/" className="pill-btn">
          Back to Home
        </Link>
        <Link to="/search" className="pill-btn">
          Back to Search
        </Link>
      </div>

      <div className="card">
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{
            width: '100%',
            maxHeight: '280px',
            objectFit: 'cover',
            borderRadius: '12px',
            marginBottom: '14px',
          }}
        />
        <div className="profile-header">
          <div>
            <h1 className="page-title" style={{ marginBottom: 4 }}>
              {recipe.title}
            </h1>
            <p className="recipe-meta">{recipe.meta}</p>
          </div>
          <button
            type="button"
            className="pill-btn"
            onClick={handleSaveFavorite}
            disabled={saving}
            style={{ background: '#18181b', color: '#ffffff', borderColor: '#18181b' }}
          >
            {saving ? 'Saving...' : 'Save to Favorites'}
          </button>
        </div>
        {status && (
          <p className="recipe-meta" style={{ marginTop: 10, fontWeight: 600 }}>
            {status}
          </p>
        )}
      </div>

      <div className="card">
        <h2 style={{ margin: '0 0 10px', fontSize: '1.15rem' }}>Ingredients</h2>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.6 }}>
          {recipe.ingredients.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2 style={{ margin: '0 0 10px', fontSize: '1.15rem' }}>Instructions</h2>
        <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.6 }}>
          {recipe.instructions.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
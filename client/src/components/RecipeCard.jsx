import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <Link to={`/recipe/${recipe.id}`} state={{ recipe }}>
        <h3>{recipe.title}</h3>
      </Link>
    </article>
  );
}

export default RecipeCard;

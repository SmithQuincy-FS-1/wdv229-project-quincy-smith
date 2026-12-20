import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  const recipeId = recipe.id ?? recipe.idMeal;
  const recipeTitle = recipe.title ?? recipe.strMeal;

  return (
    <article className="recipe-card">
      <Link to={`/recipe/${recipeId}`} state={{ recipe }}>
        <h3>{recipeTitle}</h3>
      </Link>
    </article>
  );
}

export default RecipeCard;

// src/pages/RecipeDetailPage.jsx
import { useParams, Link } from "react-router-dom";
import { recipes } from "../data/recipes";

export default function RecipeDetailPage() {
  let { id } = useParams();

  let recipe =
    recipes.find(function (item) {
      return item.id === id;
    }) || recipes[0];

  return (
    <main>
      <nav aria-label="Breadcrumb">
        <Link to="/">Back to Home</Link> | <Link to="/search">Back to Search</Link>
      </nav>

      <article>
        <header>
          <h1>Recipe Details</h1>
          <h2>{recipe.title}</h2>
          <p>{recipe.summary}</p>
        </header>

        <section aria-label="Ingredients">
          <h3>Ingredients:</h3>
          <ul>
            {recipe.ingredients.map(function (ingredient, index) {
              return <li key={index}>{ingredient}</li>;
            })}
          </ul>
        </section>

        <section aria-label="Instructions">
          <h3>Instructions:</h3>
          <ol>
            {recipe.instructions.map(function (step, index) {
              return <li key={index}>{step}</li>;
            })}
          </ol>
        </section>
      </article>
    </main>
  );
}

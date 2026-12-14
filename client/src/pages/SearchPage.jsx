// src/pages/SearchPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { recipes, dietaryFilters } from "../data/recipes";

export default function SearchPage() {
  let [searchTerm, setSearchTerm] = useState("");
  let [activeDiet, setActiveDiet] = useState("");

  let filteredRecipes = recipes.filter(function (recipe) {
    let matchesQuery =
      recipe.title.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
      recipe.diet.toLowerCase().includes(searchTerm.trim().toLowerCase());

    let matchesDiet = activeDiet
      ? recipe.diet.toLowerCase() === activeDiet.toLowerCase() ||
        recipe.dietaryTags.includes(activeDiet)
      : true;

    return matchesQuery && matchesDiet;
  });

  return (
    <main>
      <section aria-label="Search Controls">
        <h1>Search</h1>
        <label htmlFor="recipe-search-input">Search Recipes</label>
        <input
          id="recipe-search-input"
          type="search"
          value={searchTerm}
          placeholder="Search"
          onChange={function (event) {
            setSearchTerm(event.target.value);
          }}
        />

        <nav aria-label="Search Dietary Filters">
          {dietaryFilters.map(function (diet) {
            let isSelected = activeDiet === diet;
            return (
              <button
                key={diet}
                type="button"
                aria-pressed={isSelected}
                onClick={function () {
                  if (activeDiet === diet) {
                    setActiveDiet("");
                  } else {
                    setActiveDiet(diet);
                  }
                }}
              >
                {diet}
              </button>
            );
          })}
        </nav>
      </section>

      <section aria-label="Popular Recipes">
        <h2>Popular Recipes</h2>
        {filteredRecipes.length === 0 ? (
          <p>No matching recipes found.</p>
        ) : (
          filteredRecipes.map(function (recipe) {
            return (
              <article key={recipe.id}>
                <h3>
                  <Link to={"/recipe/" + recipe.id}>{recipe.title}</Link>
                </h3>
                <p>{recipe.summary}</p>
              </article>
            );
          })
        )}
      </section>
    </main>
  );
}


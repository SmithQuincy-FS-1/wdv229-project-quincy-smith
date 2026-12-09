// src/pages/DashboardPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { recipes, dietaryFilters } from "../data/recipes";

export default function DashboardPage() {
  let [selectedDiet, setSelectedDiet] = useState("");
  let [userName] = useState("Quincy");

  let visibleRecipes = selectedDiet
    ? recipes.filter(function (item) {
        return (
          item.diet.toLowerCase() === selectedDiet.toLowerCase() ||
          item.dietaryTags.includes(selectedDiet)
        );
      })
    : recipes;

  function handleDietClick(dietLabel) {
    if (selectedDiet === dietLabel) {
      setSelectedDiet("");
    } else {
      setSelectedDiet(dietLabel);
    }
  }

  return (
    <main>
      <section aria-label="Profile and Quick Filters">
        <h1>Home</h1>
        <p>
          <strong>{userName}</strong>{" "}
          <Link to="/settings">Edit</Link>
        </p>

        <nav aria-label="Dietary Filters">
          {dietaryFilters.map(function (diet) {
            let isActive = selectedDiet === diet;
            return (
              <button
                key={diet}
                type="button"
                onClick={function () {
                  handleDietClick(diet);
                }}
                aria-pressed={isActive}
              >
                {diet}
              </button>
            );
          })}
          {selectedDiet && (
            <button
              type="button"
              onClick={function () {
                setSelectedDiet("");
              }}
            >
              Clear Filter
            </button>
          )}
        </nav>
      </section>

      <section aria-label="Featured Recipes">
        {visibleRecipes.map(function (recipe) {
          return (
            <article key={recipe.id}>
              <h2>
                <Link to={"/recipe/" + recipe.id}>{recipe.title}</Link>
              </h2>
              <p>{recipe.summary}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
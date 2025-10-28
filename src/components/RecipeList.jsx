import React from 'react';
import RecipeCard from './RecipeCard';

function RecipeList({ recipes }) {
  if (!recipes.length) {
    return null;
  }

  return (
    <div className="recipe-list">
      {recipes.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}

export default RecipeList;

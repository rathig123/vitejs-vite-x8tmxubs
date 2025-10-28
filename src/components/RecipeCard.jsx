import React, { useState } from 'react';
import RecipeModal from './RecipeModal';

function RecipeCard({ meal }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="recipe-card" onClick={() => setShowModal(true)}>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h3>{meal.strMeal}</h3>
      </div>

      {showModal && (
        <RecipeModal mealId={meal.idMeal} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

export default RecipeCard;

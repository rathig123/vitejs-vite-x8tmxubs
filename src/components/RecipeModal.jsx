import React, { useEffect, useState } from 'react';
import './RecipeModal.css';

function RecipeModal({ mealId, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
      .then((res) => res.json())
      .then((data) => setDetails(data.meals[0]));
  }, [mealId]);

  if (!details) return <div className="modal">Loading...</div>;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <h2 className="modal-title">{details.strMeal}</h2>
        <img
          className="modal-image"
          src={details.strMealThumb}
          alt={details.strMeal}
        />

        <div className="modal-info">
          <p>
            <strong>Category:</strong> {details.strCategory}
          </p>
          <p>
            <strong>Area:</strong> {details.strArea}
          </p>
          <p className="instructions-title">
            <strong>Instructions:</strong>
          </p>
          <p className="instructions-text">{details.strInstructions}</p>

          {details.strYoutube && (
            <a
              href={details.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="youtube-link"
            >
              ▶ Watch on YouTube
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;

import { useState } from 'react'
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async (query) => {
  try {
    setLoading(true);
    setError("");
    setRecipes([]);

    // Try searching by ingredient first
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`);
    let data = await res.json();

    // If no result, try searching by meal name
    if (!data.meals) {
      res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      data = await res.json();
    }

    if (data.meals) {
      setRecipes(data.meals);
    } else {
      setError("😔 No recipes found for that ingredient. Try a different one!");
    }
  } catch (err) {
    setError("⚠️ Unable to fetch recipes. Please check your internet connection.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="app-container">
      <h1>🍲 Recipe Ideas</h1>
      <SearchBar onSearch={fetchRecipes} />
      {loading && <p className="loading">Loading recipes...</p>}
      {error && <p className="error">{error}</p>}
      <RecipeList recipes={recipes} />
    </div>
  );
}

export default App;

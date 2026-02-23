import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../Button/Button";
import styles from "./MenuItem.module.css";

// Inject 'wishlist' and 'toggleWishlist' as props.
// To make this work, the wishlist state must be lifted to App.jsx
// so it can be passed to both <RestaurantView /> and <MenuItemDetails />.
const MenuItemDetails = ({ wishlist, toggleWishlist }) => {
  const [meal, setMeal] = useState(null);
  const [error, setError] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((r) => r.json())
      .then((response) => {
        if (response?.meals?.[0]) {
          setMeal(response.meals[0]);
        } else {
          throw new Error("No results");
        }
      })
      .catch((e) => {
        console.error(e);
        setError(true);
        setTimeout(() => navigate("/"), 3000);
      });
  }, [navigate, id]);

  if (error)
    return (
      <div className={styles.menuItemDetail}>
        <h2>Error loading...</h2>
      </div>
    );
  if (meal === null)
    return (
      <div className={styles.menuItemDetail}>
        <h2>Loading...</h2>
      </div>
    );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient) ingredients.push(`${measure} ${ingredient}`);
  }

  // Calculate if THIS specific meal is in the wishlist array.
  // Done safely by checking if the ID matches any ID in the saved list.
  const isWishlisted = wishlist?.some((w) => w.idMeal === meal.idMeal);

  return (
    <div className={styles.menuItemDetail}>
      {/* Creating a header row for navigation and actions */}
      <div className={styles.actionRow}>
        <Button onClick={() => navigate("/")}>Return Home</Button>

        <Button onClick={() => toggleWishlist(meal)} isSelected={isWishlisted}>
          {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        </Button>
      </div>

      <h1>{meal.strMeal}</h1>
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className={styles.image}
      />

      <p>
        <strong>Category:</strong> {meal.strCategory}
      </p>
      <p>
        <strong>Area:</strong> {meal.strArea}
      </p>
      <p>
        <strong>Tags:</strong> {meal.strTags}
      </p>

      <h2>Ingredients</h2>
      <ul>
        {ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <h2>Instructions</h2>
      <p>{meal.strInstructions}</p>

      {meal.strYoutube && (
        <div>
          <h2>Video</h2>
          <a href={meal.strYoutube} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
          </a>
        </div>
      )}
    </div>
  );
};

export default MenuItemDetails;

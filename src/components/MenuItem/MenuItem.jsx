import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import styles from "./MenuItem.module.css";

// Add isWishlisted and onToggleWishlist props here.
// These are passed down from RestaurantView.
const MenuItem = ({ dish, isWishlisted, onToggleWishlist }) => {
  const { strMeal: name, strMealThumb: image } = dish;
  const navigate = useNavigate();

  return (
    <div className={styles.menuItem}>
      <h3>{name}</h3>
      <img src={image} alt={name} />

      {/* Create a container for the buttons and add two buttons.
          The first button navigates to the details page for this meal.
          The second button toggles the wishlist status for this meal. */}
      <div className={styles.menuItemBtnContainer}>
        <Button onClick={() => navigate(`/meals/${dish.idMeal}`)}>
          Details
        </Button>

        <Button onClick={onToggleWishlist} isSelected={isWishlisted}>
          {isWishlisted ? "Saved" : "Save"}
        </Button>
      </div>
    </div>
  );
};

export default MenuItem;

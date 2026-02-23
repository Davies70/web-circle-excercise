import { useEffect, useState } from "react";
// Import 'useDebounce' (value hook) instead of 'useDebouncedCallback'.
// Debouncing the value allows us to write a completely normal, synchronous useEffect.
import { useDebounce } from "use-debounce";
import MenuItem from "../components/MenuItem/MenuItem.jsx";
import styles from "./RestaurantView.module.css";
import NavBar from "../components/NavBar/NavBar.jsx";
import SearchField from "../components/SearchField/SearchField.jsx";
// Import newly created modal component
import WishlistModal from "../components/WishlistModal/WishlistModal.jsx";
import Button from "../components/Button/Button.jsx";

const RestaurantView = ({ wishlist, toggleWishlist }) => {
  const [dishes, setDishes] = useState([]);

  // Added state to actually track what the user types.
  // The original code rendered a <SearchField /> but had no way to know what was typed inside it.
  const [searchTerm, setSearchTerm] = useState("");

  // Debounce the search string itself.
  // This means 'debouncedSearchTerm' will only update 500ms after the user STOPS typing.
  // Because it's a standard React state/variable, we can safely put it in a useEffect dependency array.
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

  // New state specifically to control the visibility of the modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Use a standard React useEffect instead of wrapping the effect in a debounce.
  // This ensures React has synchronous access to the cleanup function (the 'return' at the bottom).
  useEffect(() => {
    // Replaced 'currentEffect' with 'ignore' (standard React docs convention).
    // Because this is inside a normal useEffect, this variable will actually work to prevent race conditions.
    let ignore = false;

    //  Inject `${debouncedSearchTerm}` into the URL.
    // The original code had `?s=` hardcoded, meaning it only ever fetched a default list and never searched.
    fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${debouncedSearchTerm}`,
    )
      .then((res) => {
        if (!res.ok) {
          return { meals: null };
        }
        return res.json();
      })
      .then((result) => {
        // This check actually works now because the cleanup function
        // below is properly registered by React when the effect runs.
        if (ignore) {
          return;
        }
        setDishes(result.meals ?? []);
      })
      .catch(() => {
        if (ignore) {
          return;
        }
        setDishes([]);
      });

    // This cleanup function is now synchronously returned directly to React.
    // In the original code, this was returned to the 'useDebouncedCallback' timer and vanished into the void,
    // meaning the "stale data" bug the comments warned about would still happen.
    return () => {
      ignore = true;
    };
  }, [debouncedSearchTerm]); // The effect safely re-runs ONLY when the debounced value changes.

  return (
    <>
      <NavBar>
        <h1>ReDI React Restaurant</h1>
        {/* Passed down the value and an onChange updater.
            The original <SearchField /> was an isolated, "dumb" component that couldn't 
            communicate with this parent component to trigger API calls. */}
        <SearchField
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {/* Added a button to open the wishlist modal */}
        <Button onClick={() => setIsModalOpen(true)}>
          Wishlist ({wishlist.length})
        </Button>
      </NavBar>

      <div className={styles.restaurantWrapper}>
        <div className={styles.menu}>
          {dishes.length > 0 ? (
            dishes.map((dish) => {
              const isWishlisted = wishlist.some(
                (w) => w.idMeal === dish.idMeal,
              );
              return (
                <MenuItem
                  dish={dish}
                  key={dish.idMeal}
                  isWishlisted={isWishlisted}
                  onToggleWishlist={() => toggleWishlist(dish)}
                />
              );
            })
          ) : (
            <p>No dishes found :(</p>
          )}
        </div>
      </div>
      {/* Mount the modal at the very end of our component.
          Because it uses 'position: fixed' in its CSS, it will overlay everything 
          else on the page perfectly regardless of where it sits in the HTML. */}
      <WishlistModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        wishlist={wishlist}
        onToggleWishlist={toggleWishlist}
      />
    </>
  );
};

export default RestaurantView;

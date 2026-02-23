import styles from "./WishlistModal.module.css";

// Pass in 'isOpen' to control visibility, 'onClose' to hide it,
// the 'wishlist' array to display data, and 'onToggleWishlist' to let users remove items.
const WishlistModal = ({ isOpen, onClose, wishlist, onToggleWishlist }) => {
  // If the modal is not meant to be open, we return null.
  // This prevents React from rendering unnecessary HTML nodes into the DOM.
  if (!isOpen) return null;

  return (
    // The overlay acts as a dark, semi-transparent background.
    // Clicking the overlay itself will trigger the onClose function.
    <div className={styles.overlay} onClick={onClose}>
      {/* e.stopPropagation() prevents the click event from bubbling up 
          to the overlay. This means clicking INSIDE the white modal box won't close it. */}
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Your Wishlist</h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className={styles.content}>
          {wishlist.length === 0 ? (
            <p className={styles.emptyMessage}>
              Your wishlist is currently empty.
            </p>
          ) : (
            <ul className={styles.list}>
              {wishlist.map((dish) => (
                <li key={dish.idMeal} className={styles.listItem}>
                  <div className={styles.itemInfo}>
                    <img
                      src={dish.strMealThumb}
                      alt={dish.strMeal}
                      className={styles.thumbnail}
                    />
                    <span className={styles.itemName}>{dish.strMeal}</span>
                  </div>

                  {/* Reuse the exact same toggle function from the parent. 
                      Because the dish is already in the array, toggling it removes it. */}
                  <button
                    className={styles.removeButton}
                    onClick={() => onToggleWishlist(dish)}
                    aria-label={`Remove ${dish.strMeal} from wishlist`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistModal;

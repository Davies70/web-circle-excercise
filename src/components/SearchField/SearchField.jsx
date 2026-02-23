import styles from "./SearchField.module.css";

// Destructure 'value' and 'onChange' from the props.
// This allows the parent component (RestaurantView) to pass down its state
// and its state-updating function, connecting this input to the rest of the app.
const SearchField = ({ value, onChange }) => {
  return (
    <div className={styles.wrapper}>
      <input
        placeholder="Filter dishes..."
        type="text"
        aria-label="Search dishes"
        // Bind the input's value to the parent's state.
        // This makes the parent the "single source of truth" for what is in the box.
        value={value}
        // Bind the onChange event. Every time the user
        // presses a key, this fires the parent's state updater (setSearchTerm),
        // which then flows back down to update the 'value' prop.
        onChange={onChange}
        className={styles.search}
      />
    </div>
  );
};

export default SearchField;

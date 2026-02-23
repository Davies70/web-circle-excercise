// Import useState and useEffect to manage our global wishlist state
import { useState, useEffect } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary.jsx";
import MenuItemDetails from "./components/MenuItem/MenuItemDetails.jsx";
import RestaurantView from "./views/RestaurantView.jsx";

import "./App.css";

function App() {
  // Lifting State Up!
  // By moving the wishlist state to the router level, it acts as a global state
  // that survives navigation. We can now pass it to both the home page and the details page.
  const [wishlist, setWishlist] = useState(() => {
    const savedList = localStorage.getItem("redi_restaurant_wishlist");
    return savedList ? JSON.parse(savedList) : [];
  });

  // Syncing to localStorage globally
  useEffect(() => {
    localStorage.setItem("redi_restaurant_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // The toggle function also lives at the top level now
  const toggleWishlist = (dishToToggle) => {
    setWishlist((prevWishlist) => {
      const isAlreadySaved = prevWishlist.some(
        (dish) => dish.idMeal === dishToToggle.idMeal,
      );
      if (isAlreadySaved) {
        return prevWishlist.filter(
          (dish) => dish.idMeal !== dishToToggle.idMeal,
        );
      } else {
        return [...prevWishlist, dishToToggle];
      }
    });
  };

  return (
    <Router>
      <Routes>
        {/* Inject the state and the action function as props into our routes */}
        <Route
          index
          element={
            <RestaurantView
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          }
        />
        <Route
          path="/meals/:id"
          element={
            <MenuItemDetails
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          }
        />
        <Route path="/*" element={<p>404 Page not found</p>} />
      </Routes>
    </Router>
  );
}

// Wrap App in an ErrorBoundary to help us with development bugs
export default function WrappedApp() {
  return import.meta.env.MODE === "development" ? (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  ) : (
    <App />
  );
}

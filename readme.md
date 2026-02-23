## Overview of My Approach

Implemented a performant, debounced search feature and a persistent wishlist system using React state management and localStorage.

---

## Feature 1: Search Functionality

**State vs. Effect Debouncing**  
Instead of debouncing the `useEffect` itself (which breaks React's synchronous cleanup functions), I used the `use-debounce` hook to debounce the `searchTerm` value. This allows the effect to run synchronously and cleanly.

**Race Condition Prevention**  
Implemented a standard `ignore` boolean flag inside the `useEffect`. This ensures that if a user types quickly and triggers multiple API calls, out-of-sequence responses are discarded, preventing stale data from rendering.

**Controlled Inputs**  
Refactored `<SearchField />` into a controlled component by passing `value` and `onChange` props from the parent. Native CSS pseudo-classes (`:hover` and `:focus`) were used for interaction styling to avoid unnecessary React re-renders.

---

## Feature 2: Wishlist (Bonus)

**Wishlist UI (Modal)**  
Built a dedicated `<WishlistModal />` with a fixed overlay and conditional rendering (`isOpen` state). This allows users to view, manage, and remove their saved items directly from the main view without forced page navigations.

**Lifting State Up**  
To allow users to add items from the `MenuItemDetails` page and view them on the `RestaurantView` page, I lifted the wishlist state to the top-level routing component (`App.jsx`).

**Data Persistence**  
Used lazy initial state and a `useEffect` to sync the wishlist to the browser's `localStorage`. This ensures the user's saved items survive page refreshes.

**Component Reuse**  
Instead of creating a redundant button component or injecting inline styles, I reused the existing `<Button />` component’s `isSelected` prop to conditionally style the Wishlist buttons, maintaining the project's original design system.

# Code Challenge

Our resturaunt is launching tomorrow, but we haven't been able to finish our website! Can you help us?

We really need to get our search functionality finished, we've got an input field ready, but we need to complete the search functionality. Given an input string, it should return matching dishes.

As a bonus, we'd really like to have a wishlist feature, where users can add (and remove) dishes. They should be able to view this list somewhere.

## What we want to see

- We're more interested in your thought process, rather than finished production code.
- If you need a reminder on a certain syntax, it's fine to ask the screener, or use your preferreed search engine for a reminder.
- It's good to ask questions! If there's anything at all you're not sure about, your screener will be happy to help.

## Cloning the Repository

```
git clone https://github.com/ReDI-School/web-circle-excercise.git
```

## Running the project

To run this project, you need to first download and install all the dependencies.

```
 npm install
```

Then, you can run your development server and access your application via browser (default [http://localhost:5173/](http://localhost:5173/)).

```
  npm run dev
```

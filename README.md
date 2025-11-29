# Foodie Place - Dynamic React Food Listing Website

## Project Description
This Project Demonstrates A Fully Functional And Dynamic Food Listing Website Built Using React. It Fetches Restaurant Data Directly From Swiggy API Using Fetch Calls. To Avoid CORS Issues During Development, The Chrome Extension **"CORS Unblock"** Was Used. The Website Is Designed To Be Interactive, User-Friendly, And Shows Dynamic UI Updates Based On User Actions.

## Features
- **API Data Fetching:** Fetches Real-Time Restaurant Data From Swiggy API.

- **Shimmer UI Loading Effect:** While Data Is Being Fetched, A Shimmer Effect Is Shown To Avoid Boring Blank Loading Screens.

- **Login/Logout Button:** Implemented Using `useState`. Clicking The Button Toggles The State Between Login And Logout, Re-Rendering The UI Dynamically.

- **Dynamic Search Bar:** Filters Restaurants Based On User Input. Stores Original API Data In Separate State To Allow Resetting Back To All Restaurants When Search Is Cleared.

- **Top Rated Filter Button:** Filters Restaurants With Average Rating Above 4 Using Mock Data.

- **Conditional Rendering:** Utilized To Show Loading Shimmer, Filtered Results, Or All Data Based On State.

- **Reusable Components:** Each Restaurant Card Is A Component That Can Be Easily Reused And Extended.

## React Concepts Covered
- Functional Components And JSX

- `useState` For State Management

- `useEffect` For Side Effects And API Calls

- Conditional Rendering (`if-else` And Ternary Operator)

- Dynamic Data Rendering With `.map()` Function

- Component Reusability

- Virtual DOM Understanding

- State-Based UI Updates And Re-Rendering


## Project Structure
- `App.jsx` - Root Component Managing Header, Body, And Footer

- `Header.jsx` - Contains Logo, Search Bar, Login/Logout Button, Navigation

- `Body.jsx` - Fetches API Data, Handles Filtering, Search, And Conditional Rendering

- `CardItems.jsx` - Displays Individual Restaurant Information

- `ShimmerUI.jsx` - Shimmer Placeholder Component For Loading State

- `MockData.js` - Mock Data For Initial Display And Testing

## How It Works
1. On Page Load, `Body` Component Calls Swiggy API To Fetch Restaurant Data.

2. While Data Loads, `ShimmerUI` Cards Are Displayed As A Loading Placeholder.

3. Once Data Is Fetched, It Is Stored In `DummyData` State And Shown On The UI.

4. Search Input Filters The Original API Data Using `FilteredRestaurant` State, Showing Only Matching Restaurants.

5. Clicking The Filter Button Shows Top Rated Restaurants Using Mock Data.

6. Login Button Updates Its Text Dynamically Using `useState`, Demonstrating State-Based Re-Rendering.



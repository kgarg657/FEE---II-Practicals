
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Favourites from "./pages/Favourites";

import "./App.css";

function App() {

  const [favourites, setFavourites] = useState([]);

  function addFavourite(show) {
    const exists = favourites.find(item => item.id === show.id);

    if (exists) {
      setFavourites(favourites.filter(item => item.id !== show.id));
    } else {
      setFavourites([...favourites, show]);
    }
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              favourites={favourites}
              addFavourite={addFavourite}
            />
          }
        />

        <Route
          path="/search"
          element={
            <Search
              favourites={favourites}
              addFavourite={addFavourite}
            />
          }
        />

        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              addFavourite={addFavourite}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

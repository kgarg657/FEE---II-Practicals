
import { useState } from "react";
import ShowCard from "../components/ShowCard";

function Search({ favourites, addFavourite }) {
    const apiurl = import.meta.env.VITE_API_URL;
  const [query, setQuery] = useState("");
  const [shows, setShows] = useState([]);

  async function searchShows() {

    if (query.trim() === "") {
      return;
    }

    const response = await fetch(
      `${apiurl}/search/shows?q=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    const results = data.map(item => item.show);

    setShows(results);
  }

  return (
    <div className="container">

      <h1>Search Shows</h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Enter show name......."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button onClick={searchShows}>
          Search
        </button>

      </div>

      <div className="show-list">

        {shows.map(show => (
          <ShowCard
            key={show.id}
            show={show}
            favourites={favourites}
            addFavourite={addFavourite}
          />
        ))}

      </div>

      {shows.length === 0 && (
        <p>Search for a show to see results.</p>
      )}

    </div>
  );
}

export default Search;

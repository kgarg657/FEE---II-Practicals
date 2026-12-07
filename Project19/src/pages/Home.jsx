
import { useEffect, useState } from "react";
import ShowCard from "../components/ShowCard";

function Home({ favourites, addFavourite }) {

  const [shows, setShows] = useState([]);

  useEffect(() => {

    async function getShows() {

      const categories = ["drama", "comedy", "thriller", "fantasy"];

      const requests = categories.map(category =>
        fetch(`https://api.tvmaze.com/search/shows?q=${category}`)
          .then(res => res.json())
      );
      const results = await Promise.all(requests);

      const allShows = results.flat().map(item => item.show);
yb
      const uniqueShows = allShows.filter(
        (show, index, self) =>
          index === self.findIndex(item => item.id === show.id)
      );

      setShows(uniqueShows.slice(0, 16));
    }

    getShows();

  }, []);

  return (
    <div className="container">

      <h1>Recommended Shows</h1>
      <p>Explore some shows you might like.</p>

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

    </div>
  );
}

export default Home;

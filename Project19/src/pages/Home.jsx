
import { useEffect, useState } from "react";
import ShowCard from "../components/ShowCard";

function Home({ favourites, addFavourite }) {

  const [shows, setShows] = useState({});

  useEffect(() => {

    async function getShows() {

      const apiurl = import.meta.env.VITE_API_URL;

      const categories = ["drama", "comedy", "thriller", "fantasy"];

      const requests = categories.map(category =>
        fetch(`${apiurl}/search/shows?q=${category}`)
          .then(res => res.json())
      );

      const results = await Promise.all(requests);

      const data = {};

      categories.forEach((category, index) => {
        data[category] = results[index].map(item => item.show);
      });

      setShows(data);
    }

    getShows();

  }, []);

  return (
    <div className="container">

      <h1>Recommended Shows</h1>
      <p>Explore shows from different genres.</p>

      {Object.keys(shows).map(category => (

        <div key={category}>

          <h2 className="category-heading">
            {category}
          </h2>

          <div className="show-list">

            {shows[category].slice(0, 5).map(show => (

              <ShowCard
                key={show.id}
                show={show}
                favourites={favourites}
                addFavourite={addFavourite}
              />

            ))}

          </div>

        </div>

      ))}

    </div>
  );
}

export default Home;

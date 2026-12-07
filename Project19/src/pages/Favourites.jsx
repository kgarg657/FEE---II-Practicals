
import ShowCard from "../components/ShowCard";

function Favourites({ favourites, addFavourite }) {

  return (
    <div className="container">

      <h1>My Favourites</h1>

      {favourites.length === 0 ? (
        <p>You have not added any favourites yet.</p>
      ) : (

        <div className="show-list">

          {favourites.map(show => (
            <ShowCard
              key={show.id}
              show={show}
              favourites={favourites}
              addFavourite={addFavourite}
            />
          ))}

        </div>

      )}

    </div>
  );
}

export default Favourites;

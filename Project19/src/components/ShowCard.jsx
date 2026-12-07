
function ShowCard({ show, favourites, addFavourite }) {

  const isFavourite = favourites.some(
    item => item.id === show.id
  );

  return (
    <div className="show-card">

      {show.image && (
        <img
          src={show.image.medium}
          alt={show.name}
        />
      )}

      <h3>{show.name}</h3>

      <p>
        Rating: {show.rating.average || "N/A"}
      </p>

      <p>
        Genre: {show.genres.slice(0, 2).join(", ") || "N/A"}
      </p>

      <button onClick={() => addFavourite(show)}>
        {isFavourite ? "Remove Favourite" : "Add Favourite"}
      </button>

    </div>
  );
}

export default ShowCard;

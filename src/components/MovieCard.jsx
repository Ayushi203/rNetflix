function MovieCard({ movie , onClick }) {
  return (
    <div className="card" onClick={() => onClick(movie)}>
      <img src={movie.bannerUrl} alt={movie.name} />

      <div className="info">
        <h3>{movie.name}</h3>

        <p className="genre">{movie.genre}</p>

        <p className="year">{movie.releaseYear}</p>
      </div>
    </div>
  );
}

export default MovieCard;
import { Link } from "react-router-dom";

function MovieItem({ movie }) {
  return (
    <Link to={`/details/${movie.id}`} className="card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <h3>{movie.title}</h3>
      <p>⭐ {movie.vote_average}</p>
    </Link>
  );
}

export default MovieItem;

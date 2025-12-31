import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = "e70d574269042254b19527068b639d68";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then(setMovie);

    fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setCast(data.cast.slice(0, 8)));

    fetch(`https://api.themoviedb.org/3/movie/${id}/images?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setImages(data.backdrops.slice(0, 6)));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="details">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div>
        <h2>{movie.title}</h2>
        <p>{movie.overview}</p>
        <p><b>Release:</b> {movie.release_date}</p>
        <p><b>Rating:</b> ⭐ {movie.vote_average}</p>

        <h3>Cast</h3>
        <div className="row">
          {cast.map((c) => (
            <div key={c.id} className="small-card">
              <img
                src={
                  c.profile_path
                    ? `https://image.tmdb.org/t/p/w300${c.profile_path}`
                    : "https://via.placeholder.com/120x160"
                }
                alt={c.name}
              />
              <p>{c.name}</p>
            </div>
          ))}
        </div>

        <h3>Gallery</h3>
        <div className="row">
          {images.map((img, i) => (
            <img
              key={i}
              className="gallery-img"
              src={`https://image.tmdb.org/t/p/w500${img.file_path}`}
              alt="scene"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Details;

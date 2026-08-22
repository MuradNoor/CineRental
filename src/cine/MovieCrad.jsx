import { useState } from "react";
import Tag from "../assets/tag.svg";
import { getImgUrl } from "../utils/utility";
import MovieDetailsModal from "./MovieDetailsModal";
import Rating from "./Rating";

const MovieCrad = ({ movie }) => {
  const [showMovieDetails, setShowMovieDeatils] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleModalClose = () => {
    setSelectedMovie(null);
    setShowMovieDeatils(false);
  };
  const handleSelectedMovie = (movie) => {
    setSelectedMovie(movie);
    setShowMovieDeatils(true);
  };
  return (
    <>
      {showMovieDetails && (
        <MovieDetailsModal movie={movie} onClose={handleModalClose} />
      )}
      <figure className="p-4 border border-black/10 shadow-sm dark:border-white/10 rounded-xl">
        <a href="#" onClick={() => handleSelectedMovie(selectedMovie)}>
          <img
            className="w-full object-cover"
            src={getImgUrl(movie.cover)}
            alt={movie.title}
          />
          <figcaption className="pt-4">
            <h3 className="text-xl mb-1">{movie.title}</h3>
            <p className="text-[#575A6E] text-sm mb-2">{movie.genre}</p>
            <div className="flex items-center space-x-1 mb-5">
              <Rating value={movie.rating} />
            </div>
            <button
              className="bg-[#00d991] w-full rounded-lg py-2 px-5 flex items-center justify-center gap-2 text-[#171923] font-semibold text-sm"
              href="#"
            >
              <img src={Tag} alt="" />
              <span>{movie.price}</span>
            </button>
          </figcaption>
        </a>
      </figure>
    </>
  );
};

export default MovieCrad;

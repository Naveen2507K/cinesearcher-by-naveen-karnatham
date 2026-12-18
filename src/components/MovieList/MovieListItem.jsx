import { useState } from "react";

import moviesApi from "apis/movies";
import MovieModal from "components/commons/MovieModal";
import { Typography, Button } from "neetoui";

const MovieListItem = ({
  Poster: poster,
  Title: title,
  Year: year,
  Type: type,
  imdbID: movieID,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [movie, setMovie] = useState({});

  const handleClick = async () => {
    try {
      const params = { i: movieID, apiKey: process.env.REACT_APP_API_KEY };
      const response = await moviesApi.fetch(params);

      setMovie(response);
      setShowModal(true);
    } catch (e) {
      console.log(`Error occurred when fetching the movie ${e}`);
    }
  };

  return (
    <div className="neeto-ui-border-#ddd neeto-ui-shadow-lg neeto-ui-rounded-xl flex w-60 flex-col items-center justify-between border p-4">
      <img alt={title} className="h-40" src={poster} />
      <Typography className="self-start" weight="bold">
        {title}
      </Typography>
      <Typography className="self-start" weight="light">
        {type} • {year}
      </Typography>
      <Button
        className="font-bold text-[#4a90e2]"
        label="View details"
        onClick={handleClick}
      />
      {showModal && <MovieModal movie={movie} setShowModal={setShowModal} />}
    </div>
  );
};

export default MovieListItem;

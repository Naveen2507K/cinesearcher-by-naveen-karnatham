import { useState } from "react";

import moviesApi from "apis/movies";
import MovieModal from "components/commons/MovieModal";
import { Typography, Button } from "neetoui";
import useHistoryStore from "stores/useHistoryStore";

const MovieListItem = ({
  Poster: poster,
  Title: title,
  Year: year,
  Type: type,
  imdbID: movieID,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [movie, setMovie] = useState({});
  const { updateHistory } = useHistoryStore();

  const handleClick = async () => {
    try {
      const params = { i: movieID, apiKey: process.env.REACT_APP_API_KEY };
      const response = await moviesApi.fetch(params);

      setMovie(response);
      setShowModal(true);
      updateHistory({ movieID, title });
    } catch (e) {
      console.log(`Error occurred when fetching the movie ${e}`);
    }
  };

  return (
    <div className="neeto-ui-border-#ddd neeto-ui-shadow-lg neeto-ui-rounded-xl flex w-60 flex-col items-start justify-between border p-2">
      <img alt={title} className="inline-block h-40 self-center" src={poster} />
      <Typography className="ml-2" weight="bold">
        {title}
      </Typography>
      <Typography className="ml-2" weight="light">
        {type} • {year}
      </Typography>
      <Button
        className="ml-2 bg-gray-200 font-bold text-blue-700 hover:bg-gray-300"
        label="View details"
        onClick={handleClick}
      />
      {showModal && <MovieModal movie={movie} setShowModal={setShowModal} />}
    </div>
  );
};

export default MovieListItem;

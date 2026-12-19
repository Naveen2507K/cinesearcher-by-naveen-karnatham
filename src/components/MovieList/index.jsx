import { useEffect, useState } from "react";

import moviesApi from "apis/movies";
import useDebounce from "hooks/debounceSearch";
import { NoData } from "neetoui";

import MovieListItem from "./MovieListItem";

import PageLoader from "../commons/PageLoader";

const MovieList = ({ searchKey }) => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const debounceSearchKey = useDebounce(searchKey);

  const fetchMovies = async movieParams => {
    setIsLoading(true);
    try {
      const data = await moviesApi.fetch(movieParams);
      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setError(data.Error);
        setMovies([]);
      }
    } catch (e) {
      console.log(`Error occurred while fetching the data: ${e}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const movieParams = {
      s: debounceSearchKey,
      apiKey: process.env.REACT_APP_API_KEY,
    };
    fetchMovies(movieParams);
  }, [debounceSearchKey]);

  if (isLoading) return <PageLoader />;

  return (
    <>
      <div className="grid grid-cols-2 justify-items-center gap-6 p-4 md:grid-cols-3 lg:grid-cols-4">
        {movies.map(movie => (
          <MovieListItem key={movie.imdbID} {...movie} />
        ))}
      </div>
      {error && (
        <div className="flex h-screen items-center justify-center">
          <NoData title={error} />
        </div>
      )}
    </>
  );
};

export default MovieList;

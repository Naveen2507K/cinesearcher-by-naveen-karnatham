import { create } from "zustand";
import { persist } from "zustand/middleware";

const useHistoryStore = create(
  persist(
    set => ({
      history: [], //[{movieId, title}]
      activeMovieID: "", //movieId
      updateHistory: movie => {
        set(({ history }) => {
          const movieExists = history.some(
            obj => obj.movieID === movie.movieID
          );
          if (!movieExists) {
            return {
              history: [...history, movie],
              activeMovieID: movie.movieID,
            };
          }

          return { history, activeMovieID: movie.movieID };
        });
      },
    }),
    { name: "movie-history" }
  )
);

export default useHistoryStore;

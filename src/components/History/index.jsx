import { Typography } from "neetoui";
import useHistoryStore from "stores/useHistoryStore";

import HistoryListItem from "./HistoryListItem";

const History = () => {
  const { history } = useHistoryStore();

  return (
    <div className=" my-10 flex w-1/5 flex-col items-center gap-8 border-l-2 border-gray-200 text-center">
      <Typography weight="bold">View history</Typography>
      <div className="flex w-3/4 flex-col items-center justify-center gap-1 overflow-y-auto">
        {history.map(movie => (
          <HistoryListItem key={movie.movieID} {...movie} />
        ))}
      </div>
    </div>
  );
};

export default History;

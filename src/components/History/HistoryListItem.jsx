import React from "react";

import { Typography } from "neetoui";
import useHistoryStore from "stores/useHistoryStore";

const HistoryListItem = ({ title, movieID }) => {
  const { activeMovieID } = useHistoryStore();
  const isActive = movieID === activeMovieID;

  return (
    <div
      className={`neeto-ui-border-black neeto-ui-rounded-lg font-inter w-full break-normal border py-2 text-center text-sm font-medium ${
        isActive ? "bg-blue-700 text-white" : "bg-indigo-100 text-black"
      }`}
    >
      <Typography>{title}</Typography>
    </div>
  );
};

export default HistoryListItem;

import { Typography, Button } from "neetoui";

const MovieListItem = ({
  Poster: poster,
  Title: title,
  Year: year,
  Type: type,
}) => (
  <div className="neeto-ui-border-#ddd neeto-ui-shadow-lg neeto-ui-rounded-xl flex w-60 flex-col items-center justify-between border p-4">
    <img alt={title} className="h-40" src={poster} />
    <Typography className="self-start" weight="bold">
      {title}
    </Typography>
    <Typography className="self-start" weight="light">
      {type} • {year}
    </Typography>
    <Button className="font-bold text-[#4a90e2]" label="View details" />
  </div>
);

export default MovieListItem;

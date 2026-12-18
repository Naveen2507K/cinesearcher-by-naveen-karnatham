import { Modal, Tag, Typography } from "neetoui";

const MovieModal = ({ movie, setShowModal }) => {
  const {
    Title,
    Genre,
    Poster,
    Plot,
    Director,
    Actors,
    BoxOffice,
    Year,
    Runtime,
    Language,
    Rated,
  } = movie;

  const handleClose = () => setShowModal(false);

  return (
    <div className="w-full">
      <Modal closeButton isOpen size="large" onClose={handleClose}>
        <div className="mx-10 my-5">
          <Typography style="h2" weight="bold">
            {Title}
          </Typography>
          {Genre.split(", ").map(word => (
            <Tag
              className="mr-2 mt-2 p-1"
              key={word}
              label={word}
              style="secondary"
              type="solid"
            />
          ))}
          <div className="my-5 w-auto">
            <img
              alt={Title}
              className="float-left mb-10 w-2/5 rounded-md"
              src={Poster}
            />
            <div className="flex w-3/5 flex-col gap-2 px-10">
              <Typography className="text-sm italic">{Plot}</Typography>
              <Typography>
                <strong>Director: </strong>
                {Director}
              </Typography>
              <Typography>
                <strong>Actors: </strong>
                {Actors}
              </Typography>
              <Typography>
                <strong>Box Office: </strong>
                {BoxOffice}
              </Typography>
              <Typography>
                <strong>Year: </strong>
                {Year}
              </Typography>
              <Typography>
                <strong>Runtime: </strong>
                {Runtime}
              </Typography>
              <Typography>
                <strong>Language: </strong>
                {Language}
              </Typography>
              <Typography>
                <strong>Rated: </strong>
                {Rated}
              </Typography>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MovieModal;

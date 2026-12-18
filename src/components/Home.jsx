import { useState } from "react";

import { Search } from "neetoicons";
import { Input } from "neetoui";

import MovieList from "./MovieList";

const Home = () => {
  const [searchKey, setSearchKey] = useState("");

  return (
    <div>
      <div className="mx-10 my-5">
        <Input
          placeholder="Search products"
          prefix={<Search />}
          type="search"
          value={searchKey}
          onChange={e => setSearchKey(e.target.value)}
        />
      </div>
      <MovieList searchKey={searchKey} />
    </div>
  );
};

export default Home;

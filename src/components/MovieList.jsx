import { useState } from "react";

import { Search } from "neetoicons";
import { Input } from "neetoui";

const MovieList = () => {
  const [searchKey, setSearchKey] = useState();

  return (
    <div className="mx-10 my-5">
      <Input
        placeholder="Search products"
        prefix={<Search />}
        type="search"
        value={searchKey}
        onChange={e => setSearchKey(e.target.value)}
      />
    </div>
  );
};

export default MovieList;

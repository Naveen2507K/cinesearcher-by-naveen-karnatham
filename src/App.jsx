import History from "components/History";
import Home from "components/Home";

import "./App.css";

// const App = () => <Home />;
const App = () => (
  <div className="flex flex-row gap-5">
    <Home />
    <History />
  </div>
);

export default App;

import NewsColumn from "./news";
import RateColumn from "./rate";
import "./App.css";

function App() {
  return (
    <div className="main-layout">
      <NewsColumn />
      <RateColumn />
    </div>
  );
}

export default App;

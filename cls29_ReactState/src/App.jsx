import "./App.css";
import Counter from "./Counter";
import PackingList from "./PackingList";
///named export

function App() {
  return (
    <>
      <PackingList />
      <hr />
      <Counter />
    </>
  );
}

export default App;

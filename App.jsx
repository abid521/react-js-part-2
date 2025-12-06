import { useState } from "react";
import Counter from "./App2";
function App() {
  const [fruit, setFruit] = useState("Apple");

  const handleFruit = () => {
    setFruit("Banana");
  };
  return (
    <div>
      <h1>{fruit}</h1>
      <button onClick={handleFruit}>change fruit name</button>
      <Counter />
    </div>
  );
}
export default App;

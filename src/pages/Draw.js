import { useState } from "react";

function Draw() {
  const [numbers, setNumbers] = useState([]);

  const generateDraw = () => {
    let arr = [];
    for (let i = 0; i < 5; i++) {
      arr.push(Math.floor(Math.random() * 45) + 1);
    }
    setNumbers(arr);
  };

  return (
    <div className="card">
      <h2>Monthly Draw 🎲</h2>
      <button onClick={generateDraw}>Generate Draw</button>

      <h3>{numbers.join(", ")}</h3>
      </div>
  );
}

export default Draw;
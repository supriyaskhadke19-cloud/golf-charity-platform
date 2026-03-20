import React, { useState } from 'react';

function ScoreEntry() {
  const [scores, setScores] = useState([]);
  const [inputScore, setInputScore] = useState("");

  const addScore = () => {
    if (inputScore >= 1 && inputScore <= 45) {
      // PRD Rule: Fakta last 5 scores thevne
      const newScores = [inputScore, ...scores].slice(0, 5);
      setScores(newScores);
      setInputScore("");
    } else {
      alert("Score 1 te 45 chya madhe taka!");
    }
  };

  return (
    <div style={{ marginTop: "30px", textAlign: "center" }}>
      <input 
        type="number" 
        value={inputScore} 
        onChange={(e) => setInputScore(e.target.value)}
        placeholder="Enter Score (1-45)"
        style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button onClick={addScore} style={{ marginLeft: "10px", padding: "10px 20px", cursor: "pointer", backgroundColor: "#ff6b6b", color: "white", border: "none", borderRadius: "5px" }}>
        Add Score
      </button>

      <div style={{ marginTop: "15px" }}>
        <strong>Latest 5 Scores: </strong>
        {scores.join(", ")}
      </div>
    </div>
  );
}

export default ScoreEntry;
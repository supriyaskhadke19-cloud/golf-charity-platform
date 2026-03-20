import { useState } from "react";

function Dashboard() {
  const [scores, setScores] = useState([]);
  const [input, setInput] = useState("");

  const addScore = () => {
    if (!input || input < 1 || input > 45) {
      alert("Enter score between 1 to 45");
      return;
    }

    let updated = [input, ...scores];
    if (updated.length > 5) updated.pop();

    setScores(updated);
    setInput("");
  };
return (
    <div style={{textAlign:"center"}}>
      <div className="card">
        <h1>🏌️ Dashboard</h1>

        <p><b>Subscription:</b> Active ✅</p>
        <p><b>Next Draw:</b> 25 March</p>

        <input 
          value={input} 
          onChange={(e)=>setInput(e.target.value)} 
          placeholder="Enter score (1-45)"
        />
        <br/>
        <button onClick={addScore}>Add Score</button>
         <p>Total Scores: {scores.length}</p>
        <h3>Last 5 Scores</h3>
        {scores.map((s,i)=><p key={i}>{s}</p>)}
      </div>
    </div>
      );
}

export default Dashboard;
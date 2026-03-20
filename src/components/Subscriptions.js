import React from 'react';

function Subscriptions() {
  const cardStyle = {
    border: "1px solid rgba(255,255,255,0.3)",
    padding: "20px",
    borderRadius: "15px",
    width: "200px",
    backgroundColor: "rgba(0,0,0,0.5)",
    margin: "10px"
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
      <div style={cardStyle}>
        <h3>Monthly</h3>
        <p style={{ fontSize: "24px", fontWeight: "bold" }}>$10</p>
        <button style={{ cursor: "pointer", padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#ff6b6b", color: "white" }}>
          Subscribe
        </button>
      </div>
      <div style={cardStyle}>
        <h3>Yearly</h3>
        <p style={{ fontSize: "24px", fontWeight: "bold" }}>$100</p>
        <button style={{ cursor: "pointer", padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#ff6b6b", color: "white" }}>
          Subscribe
        </button>
      </div>
    </div>
  );
}

export default Subscriptions;
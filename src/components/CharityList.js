import React from 'react';

function CharityList() {
  const charities = ["Golf for Kids", "Green Earth Golfers", "Veterans Charity", "Local Sports Club"];

  return (
    <div style={{ marginTop: "20px" }}>
      <label style={{ marginRight: "10px" }}>Select Charity: </label>
      <select style={{ padding: "10px", borderRadius: "5px" }}>
        {charities.map((charity, index) => (
          <option key={index} value={charity}>{charity}</option>
        ))}
      </select>
    </div>
  );
}

export default CharityList;
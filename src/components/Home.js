import React from 'react';
import Navbar from './Navbar'; // Same folder madhe aahe
import ScoreEntry from './ScoreEntry';
import CharityList from './CharityList';
import Subscriptions from './Subscriptions';

function Home() {
  return (
    <div>
      <Navbar /> {/* <--- Ithe Navbar add kela */}
      
      <div style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/golf-new.jpg')",
        minHeight: "150vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        color: "white",
        paddingTop: "100px", // Navbar sathi thodi jaga sodli
        textAlign: "center"
      }}>
        <h1>Golf Charity Platform</h1>
        <ScoreEntry />
        <CharityList />
        <Subscriptions />
      </div>
    </div>
  );
}

export default Home;
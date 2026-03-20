import React from 'react';

function Navbar() {
  const navStyle = {
    width: '100%',
    padding: '15px 50px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.9)',
    color: 'white',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
  };

  const linkStyle = {
    marginLeft: '25px', // Don shabdanmadhe thodi jaga
    cursor: 'pointer',
    fontSize: '1.1rem',
    fontWeight: '500',
    transition: '0.3s'
  };

  return (
    <nav style={navStyle}>
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#ff6b6b' }}>
        Golf Charity
      </div>
      <div>
        {/* Ata he shabda ekamekanpasun lamb distil */}
        <span style={linkStyle}>Home</span>
        <span style={linkStyle}>Scores</span>
        <span style={linkStyle}>Charity</span>
        <span style={linkStyle}>About</span>
      </div>
    </nav>
  );
}

export default Navbar;
import React from 'react';

const Header = () => {
  return (
    <header style={{height: "100vh", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center"}}>
      <h1>Hi, I'm Shweta 👋</h1>
      <h3>Frontend Developer</h3>

      <div style={{marginTop:"20px"}}>
        <a href="#contact">
          <button>Contact Me</button>
        </a>
      </div>
    </header>
  );
};

export default Header;
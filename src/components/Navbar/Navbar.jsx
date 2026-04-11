import React from 'react';

const Nav = () => {
  return (
    <nav style={{
      position: "fixed",
      bottom: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "#1e293b",
      padding: "10px 20px",
      borderRadius: "30px"
    }}>
      <a href="#home">Home</a> |
      <a href="#about">About</a> |
      <a href="#experience">Experience</a> |
      <a href="#portfolio">Projects</a> |
      <a href="#contact">Contact</a>
    </nav>
  );
};

export default Nav;
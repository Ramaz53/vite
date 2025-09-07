import React from 'react';
import "./Navbar.css";

const Navbar = () => {
  return (
   <nav>
    <div className="start">
    <h2>Firefly Security</h2>
    <h3>Zero Trust Cyber Security</h3>
    </div>
     <ul>
        <li>
            <a href="#">Home</a>
        </li>
        <li>
            <a href="#">Servics</a>
        </li>
        <li>
            <a href="#">Company</a>
        </li>
        <li>
            <a href="#">Resources</a>
        </li>
        <li>
            <a href="#">Contect</a>
        </li>
    <div className="box">
        <input type="text" />
    </div>
     </ul>
   </nav>
  )
}

export default Navbar
import React from 'react';
import "./Header.css";
import Navbar from '../Navbar/Navbar';

const Header = () => {
  return (
    <header>
        <div className="wrapper">
            <Navbar/>
            <div className="cta">
            <h1>
Zero Trust is not a technology you buy, but a philosophy you adopt. </h1>
           
 <p>The path to Zero Trust is an incremental process that may take years to implement</p>
        <a href="#" className='demo-btn'>
            Explor Zero Trust
        </a>
        <img src="arrow" alt="" />

        </div>
        </div>
       
    </header>
  )
}

export default Header
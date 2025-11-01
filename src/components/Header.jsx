import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo1.png';

const Header = () => {
  return (
    <Link to="/">
      <div className="Header">
        <img className="logo" src={logo} alt="" />
      </div>
    </Link>
  );
};

export default Header;

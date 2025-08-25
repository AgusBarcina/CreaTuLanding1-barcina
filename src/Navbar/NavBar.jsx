import React from 'react';
import "./NavBar.css";
import CartWidget from '../CartWidget/CartWidget';
import Logo from './logo';

const NavBar = () => {
  return (
    <>
      <header>
        <h1>Tienda Pc Gamer</h1>
        <Logo/>
      <nav>
        <ul>
          <li>Pc Armadas</li>
          <li>periféricos</li>
          <li>placas de video</li>
          <li>monitores</li>
        </ul>
      </nav>
      <div>
        <CartWidget/>
      </div>
      </header>
    </>
  );
};

export default NavBar;
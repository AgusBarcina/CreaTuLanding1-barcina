import { Link } from 'react-router-dom';
import React from 'react';
import "./NavBar.css";
import CartWidget from '../CartWidget/CartWidget';
import Logo from './logo';
import Catalogo from '../pages/Catalogo';
import HomePage from '../pages/HomePage';
const NavBar = ({ onFilterChange }) => {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 20px',
      backgroundColor: '#f0f0f0',
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      {/* Logo */}
      <Logo />

      {/* Título */}
      <h1 style={{ margin: 0 }}>Tienda Pc Gamer</h1>

      {/* Menú de categorías */}
      <nav>
        <ul style={{
          display: 'flex',
          listStyle: 'none',
          padding: 0,
          margin: 0
        }}>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/HomePage">Inicio</Link>
          <li
            style={{
              margin: '0 15px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
            onClick={() => onFilterChange('todos')}
          >
            Todos
          </li>
          <li
            style={{
              margin: '0 15px',
              cursor: 'pointer'
            }}
            onClick={() => onFilterChange('Pc armada')}
          >
            Pc Armadas
          </li>
          <li
            style={{
              margin: '0 15px',
              cursor: 'pointer'
            }}
            onClick={() => onFilterChange('Perifericos')}
          >
            Periféricos
          </li>
          <li
            style={{
              margin: '0 15px',
              cursor: 'pointer'
            }}
            onClick={() => onFilterChange('Monitores')}
          >
            Monitores
          </li>
          <li
            style={{
              margin: '0 15px',
              cursor: 'pointer'
            }}
            onClick={() => onFilterChange('Placa de video')}
          >
            Placa de video
          </li>
        </ul>
      </nav>

      {/* Cart Widget */}
      <div>
        <CartWidget />
      </div>
    </header>
  );
};

export default NavBar;
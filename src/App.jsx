import React from 'react';
import CartWidget from "./CartWidget/CartWidget";
import ItemListContainer from "./ItemListContainer/ItemListContainer";
import NavBar from "./Navbar/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Catalogo from "./pages/Catalogo";
import ProductoDetalle from './pages/ProductoDetalle';
const App = () => {
  const handleFilterChange = (category) => {
    console.log('Filtro seleccionado:', category);
    // Aquí puedes actualizar el estado o filtrar los productos
  };

  return (
    <Router>
      <NavBar onFilterChange={handleFilterChange} />
      <Routes>
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/" element={<HomePage />} /> 
        <Route path="/producto/:id" element={<ProductoDetalle />} />
      </Routes>
    </Router>
  );
};
export default App;
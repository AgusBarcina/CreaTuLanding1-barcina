import React, { useState } from 'react';
import './HomePage.css';
import Card from './Card';
import NavBar from "../Navbar/Navbar";

const HomePage = () => {
  const [categoryFilter, setCategoryFilter] = useState('todos');

  const productos = [
    {
      image: "https://www.antec.com/upload/small/2HSPG1632824759.png",
      title: "DF700",
      description: "Tengan en cuenta que el DF700 FLUX incluye 5 ventiladores de 120 mm, 3 de ellos ARGB. Además, incorpora la última solución de refrigeración: la plataforma FLUX, diseñada para aumentar el rendimiento de las GPU de la serie 30 más recientes. Para disfrutar de una experiencia gaming de alta gama",
      price: "$200.00",
      category: "Pc armada"
    },
    {
      image: "https://www.rose-systemtechnik.com/wp-content/uploads/2022/01/rose-desktop-industrie-pc-300x200-min.png",
      title: "PC-Box industriales",
      description: "Unas dimensiones compactas y una alta flexibilidad son las características fundamentales de nuestro PC-Box industrial, denominado también «PC integrado (embedded PC)». La gran selección de los distintos componentes abre un amplísimo abanico de posibilidades también para este producto.",
      price: "$175.00",
      category: "Pc armada"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-XF7a2Lb60rZcO5wudXImAq-D3TVHPsq3-Q&s",
      title: "Disco Rigido Western Digital Blue 3.5«, 6TB, SATA III, 6 Gbit/s, 5400RPM, 64MB",
      description: "Amplíe la capacidad de almacenamiento de su ordenador con los discos WD Blue, diseñados especialmente para ordenadores de sobremesa y todo en uno con diversas capacidades de almacenamiento.",
      price: "$50.00",
      category: "Perifericos"
    },
    {
      image: "https://www.perozzi.com.ar/41253-large_default/logitech-mouse-gaming-g203-lightsync-negro.jpg",
      title: "MOUSE LOGITECH G502 LIGHTSPEED WIRELESS",
      description: "Formato de datos USB: 16 bits/eje,Velocidad de respuesta USB: 1.000 Hz (1 ms), Velocidad de respuesta inalámbrica: 1.000 Hz (1 ms), Tecnología inalámbrica: Tecnología inalámbrica LIGHTSPEED, Microprocesador: ARM de 32 bits",
      price: "$30.00",
      category: "Perifericos"
    },
    {
      image: "https://www.wowchakra.com/wp-content/uploads/2022/07/WowChakraBlackWidowV3TKL-300x200.jpg",
      title: "Teclado BlackWidow Ultimate 2016",
      description: "nos encontramos delante de un producto con un diseño atractivo y bastante robusto en cuanto a calidad de materiales, con unas medidas de 475 x 171 x 39 mm (largo, ancho y alto) y un peso de 1,500 krs (kilo y medio). Solo destacamos que es algo más estrecho porque ya no tiene las teclas de macros laterales.",
      price: "$70.00",
      category: "Perifericos"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxtDBf_YoJriBhb_snCmpLvIarGsa0rLMGgA&s",
      title: "Monitor LED Samsung",
      description: "Diseñado para cuidar la salud de tus ojos y así puedas pasar horas frente al mismo sin sufrir de fatiga. Calidad de imagen en HD. Diseño super delgado.",
      price: "$80.00",
      category: "Monitores"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR15xlKtf5Sjw4kS9agOfqKc3zTwAVx_AWGpQ&s",
      title: "SAMSUNG Monitor Full HD curvo CR50 de 32 pulgadas LC32R502FHNX",
      description: "Sumérgete en la acción con el monitor curvo Full HD de 32 pulgadas Samsung CR50. Este monitor ofrece una curvatura 1500R para una experiencia visual envolvente, tecnología FreeSync para un juego fluido, modo Juego para un rendimiento optimizado y puertos HDMI y VGA para una fácil conectividad.",
      price: "$150.00",
      category: "Monitores"
    },
    {
      image: "https://statics.qloud.com.ar/318/25-01-2025-10-01-04_p03195_bigimage_73860ab38e19b512.png",
      title: "Gtx 1660 Ti Palit Dual 6gb",
      description: "con componentes de ultra lujo, demuestra la búsqueda de la perfección de AORUS. AORUS proporciona una solución de refrigeración versátil para todos los componentes clave de la tarjeta gráfica. AORUS se encarga no solo de la GPU, sino también de la VRAM y los MOSFET, garantizando una operación de overclock estable y una vida útil más larga.",
      price: "$275.00",
      category: "Placa de video"
    }
  ];

  // Función para cambiar la categoría
  const handleCategoryChange = (categoria) => {
    setCategoryFilter(categoria);
  };

  // Filtrar productos según la categoría seleccionada
  const productosFiltrados = productos.filter(p => 
    categoryFilter === 'todos' || p.category === categoryFilter
  );

  return (
    <div style={{width: "100%"}}>
      {/* Aquí llamas a NavBar y le pasas la función */}
      <NavBar onFilterChange={handleCategoryChange} />

      {/* Separador y banner */}
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <div className='imgOferta' style={{ display: 'flex', justifyContent: 'center', width: "1300px" }}>
        <img src="https://pcbox.vtexassets.com/assets/vtex.file-manager-graphql/images/0ab7802c-df2f-471c-8828-78ff6bfe2f01___86a500bd0bd336a44ba62c342ca56d9c.jpg" alt="oferta" />
      </div>
      
      {/* Mostrar productos filtrados */}
      <div style={{ display: "flex", width: "100%", justifyContent: "center", flexWrap: 'wrap' }}>
        {productosFiltrados.map((producto, index) => (
          <Card
            key={index}
            image={producto.image}
            title={producto.title}
            description={producto.description}
            price={producto.price}
            category={producto.category}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
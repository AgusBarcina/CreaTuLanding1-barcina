import CartWidget from "./CartWidget/CartWidget";
import ItemListContainer from "./ItemListContainer/ItemListContainer";
import NavBar from "./Navbar/Navbar";

const App = () => {
  return (
    <div>
      <NavBar/>
      <ItemListContainer mensaje="Aqui Veremos Los Productos!!"/>
    </div>

  );
};

export default App;
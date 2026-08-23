
import "./App.css";

import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Main from "./components/Main/Main";
import Cart from "./components/Cart/Cart";
import Contacts from "./components/Contacts/Contacts";

function App() {
  const [cart, setCart] = useState([]);
  console.log("CART В APP:", cart);

  const addToCart = (product) => {
    const isAdded = cart.some(
      (item) => item.id === product.id
    );

    if (isAdded) {
      return;
    }

    setCart((prevCart) => [
      ...prevCart,
      product,
    ]);
  };

  const deleteFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter(
        (product) => product.id !== id
      )
    );
  };

  return (
    <div>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Main addToCart={addToCart} />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              deleteFromCart={deleteFromCart}
            />
          }
        />
      </Routes>

      <Footer />
      <Contacts/>
      
    </div>
  );
}

export default App;
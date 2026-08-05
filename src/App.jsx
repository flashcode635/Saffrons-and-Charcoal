import React, { useState, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar.jsx';
import Home from './Pages/Home';
import Menu from './Pages/Menu';
import Cart from './Pages/Cart';
import Checkout from './Pages/Checkout';
import { useTheme } from './context/ThemeContext';
import './App.css';
import Footer from "./components/footer.jsx";

export const CartContext = createContext();

export default function App() {
  const [cart, setCart] = useState([]);
  const { darkMode } = useTheme();

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  return (
    <div style={{marginTop:0, paddingTop:0}}>

      <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>
        <div className={`min-h-screen  w-full      
        //  ${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-black'} 
         `} style={{
    backgroundColor: darkMode ? "#111827" : "#F9FAFB", // bg-black / bg-gray-50
    color: darkMode ? "#FFFFFF" : "#111827"            // text-white / text-black
  }}>
          <Router>
            <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
            <main 
            // className="container mx-auto  py-8 "
            className="w-full       mx-auto pt-0"
            // style={{width:'1180px',height:'max-content'}}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu addToCart={addToCart} />} />
                <Route 
                  path="/cart" 
                  element={
                    <Cart 
                      cart={cart} 
                      removeFromCart={removeFromCart}
                      updateQuantity={updateQuantity}
                    />
                  } 
                />
                <Route path="/checkout" element={<Checkout cart={cart} />} />
              </Routes>
            </main>
            <Footer/>
          </Router>
        </div>
      </CartContext.Provider>
    </div>
  );
}
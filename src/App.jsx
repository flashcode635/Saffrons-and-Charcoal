import React, { useState, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Pages/navbar';
import Home from './Pages/Home';
import Menu from './Pages/Menu';
import Cart from './Pages/Cart';
import Checkout from './Pages/Checkout';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

export const CartContext = createContext();

export default function App() {
  const [cart, setCart] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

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

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div style={{marginTop:0, paddingTop:0}}>

    <ThemeProvider value={{ darkMode, toggleTheme }}>
      <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>
        <div className={`min-h-screen min-w-screen
        //  ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} 
         `} style={{
    backgroundColor: darkMode ? "#111827" : "#F9FAFB", // bg-gray-900 / bg-gray-50
    color: darkMode ? "#FFFFFF" : "#111827"            // text-white / text-gray-900
  }}>
          <Router>
            <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
            <main 
            // className="container mx-auto  py-8 "
            className="min-w-screen mx-auto pt-0"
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
          </Router>
        </div>
      </CartContext.Provider>
    </ThemeProvider>
    </div>
  );
}
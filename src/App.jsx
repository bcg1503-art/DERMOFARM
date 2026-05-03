import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import History from './pages/History';
import Benefits from './pages/Benefits';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Login from './pages/Login';
import ResetPassword from './pages/ResetPassword';
import TestReset from './pages/TestReset';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Cart from './pages/Cart';
import AIPage from './pages/AIPage';
import './styles/global.css';
import './styles/overrides.css';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <Router>
      <Navigation isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/history" element={<History />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} currentUser={currentUser} setCurrentUser={setCurrentUser} />} />
        <Route path="/reset-password" element={<ResetPassword setCurrentUser={setCurrentUser} />} />
        <Route path="/test-reset" element={<TestReset />} />
        <Route path="/cart" element={<Cart isLoggedIn={isLoggedIn} currentUser={currentUser} />} />
        <Route path="/checkout" element={<Checkout isLoggedIn={isLoggedIn} currentUser={currentUser} />} />
        <Route path="/order-confirmation" element={<OrderConfirmation isLoggedIn={isLoggedIn} currentUser={currentUser} />} />
        <Route path="/ai" element={<AIPage />} />
      </Routes>
    </Router>
  );
}

import { useState } from 'react'
import { BrowserRouter as Router,  Routes, Route , Navigate } from "react-router-dom";
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import HeaderAndFooter from './Components/Global/HeaderAndFooter';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import ShopCatalogPage from './pages/ShopCatalog';
import Cart from './pages/Cart';
import CheckoutPage from './pages/CheckoutPage';
import { useAuthStore } from '../Store/useAuthStore';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import  GlobalLoading  from './Components/Global/GlobalLoading';
import FastLoading  from './Components/Global/FastLoading';
import { useCartStore } from '../Store/useCartStore';
import SettingsPage from './pages/SettingsPage';


function App() {
    const { user ,  authCheck , isCheckingAuth , updatingUserData } = useAuthStore();
    const { isdeletingItem } = useCartStore();

    useEffect(()=>{
        authCheck();
    },[authCheck]);
  if( isCheckingAuth ) return <GlobalLoading/>
return (
  <div className="relative min-h-screen">
    {isdeletingItem || updatingUserData ? <FastLoading /> : null}
    <Router>
      <Toaster position="top-center" reverseOrder={false} />


      <Routes>
        <Route element={<HeaderAndFooter />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop/:slug" element={<ProductDetails />} />
          <Route path="/create-account" element={!user ? <SignUp /> : <Navigate to="/" />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/shop" element={<ShopCatalogPage />} />
          <Route path="/cart" element={user ? <Cart /> : <Navigate to="/login" />} />
          <Route path="/settings" element={ user ? <SettingsPage /> : <Navigate to="/login" />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Route>
      </Routes>
    </Router>
  </div>
);
}

export default App

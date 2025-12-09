import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import UserData from './pages/UserData';
import Navbar from './components/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import Img from './pages/img';
import SoilManagement from './pages/SoilManagement';
import CropSelection from './pages/CropSelection';
import WeatherForecast from './pages/WeatherForecast';

import MarketPriceAlerts from './pages/MarketPriceAlerts';
import GovernmentSchemes from './pages/GovernmentSchemes';
import Products from './pages/Produtcs';
import Pesticides from './pages/Pesticides';
import FarmerDashboard from './pages/FarmerDashboard';
import FarmerSell from './pages/FarmerSell';
import FarmerPesticides from './pages/FarmerPesticides';
import AdminDashboard from './pages/AdminDashboard';
import AdminOrders from './pages/AdminOrders';
import AdminProducts from './pages/AdminProducts';
import MyOrders from './pages/MyOrders';
import Cart from './pages/Cart';
import DiseaseIdentification from './pages/DiseaseIdentification';
// import Citylist from './pages/Citylist';


function App() {
  return (
    <Router>
      {/* Navbar for navigation */}
      <Navbar />

      {/* Routes for different pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/userdata" element={<UserData />} />
        <Route path="/Img" element={<Img />} />
        <Route path="/SoilManagement" element={<SoilManagement />} />

        <Route path="/CropSelection" element={<CropSelection />} />
        <Route path="/WeatherForecast" element={<WeatherForecast />} />
        <Route path="/MarketPriceAlerts" element={<MarketPriceAlerts />} />
        <Route path="/GovernmentSchemes" element={<GovernmentSchemes />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pesticides" element={<Pesticides />} />
        <Route path="/farmer" element={<FarmerDashboard />} />
        <Route path="/farmer/sell" element={<FarmerSell />} />
        <Route path="/farmer/pesticides" element={<FarmerPesticides />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/disease-identification" element={<DiseaseIdentification />} />
        {/* <Route path="/Citylist" element={<Citylist />} /> */}
      
       
      </Routes>
    </Router>
  );
}

export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./dashboard";
import Login from "./login";
import Header from "./header";
import Footer from "./footer";
import Technicians from "./technicians";
import Sidenav from "./sidenav";
import Inventory from "./inventory";
import BillingPage from "./billing";


function App() {
  return (
    <Router>
      <Header />
      

      {/* add top padding so content isn’t hidden behind fixed/sticky header */}
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/technicians" element={<Technicians />} />
            <Route path="/sidenav" element={<Sidenav />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/billing" element={<BillingPage />} />
                
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;

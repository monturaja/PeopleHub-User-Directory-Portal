import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; // navbar ka path adjust kare
import Home from "./pages/Home";
import User from "./pages/User";
import About from "./pages/About";
import { Footer } from "./components/Footer";

const App = () => {
  return (
    <BrowserRouter>
      {/* Navbar common rahega */}
      <Navbar />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user" element={<User />} />
                <Route path="/about" element={<About />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;

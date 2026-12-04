import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from "./pages/Contact";
import About from "./pages/About";
//import Navbar from "./components/Navbar";
//import Footer from "./components/Footer";




const App = () => {
  return (
     <BrowserRouter>
      <Routes>
         <Route path ="/about" element={ <About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
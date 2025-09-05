import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Header from "./pages/Header";
import About from "./pages/About";
import Team from "./components/Team";
import Footer from "./components/Footer";
import ServicesPage from "./pages/Services";

const App = () => {
  return (
    <BrowserRouter>
   <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/team" element={<Team />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<ServicesPage />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
};

export default App;

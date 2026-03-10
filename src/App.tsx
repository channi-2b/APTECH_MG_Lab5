import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'

import Navbar from "./Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>

    <Navbar />

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

      <Route path="/services" element={<Services />} />

      <Route path="*" element={<NotFound />} />

    </Routes>

    </BrowserRouter>
  );
}

export default App;
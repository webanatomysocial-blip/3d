import React from "react";
import { Routes, Route } from "react-router-dom";
import LenisProvider from "./components/LenisProvider";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";

function App() {
  return (
    <LenisProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<div>404 - Page not found</div>} />
      </Routes>
    </LenisProvider>
  );
}

export default App;

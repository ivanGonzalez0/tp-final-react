import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';


import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="../inicio" element={<Home />} />
        
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;


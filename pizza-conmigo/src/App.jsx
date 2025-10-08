import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import PizzaCard from './pages/PizzaCard';
import PersonalizarPizza from './pages/PersonalizarPizza';
import ResumenCompra from './pages/ResumenCompra';

import './assets/style/home.css';
import './App.css';
import './assets/style/AboutUs.css';
import './assets/style/contacto.css';
import './assets/style/PizzaCard.css'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/pizzas" element={<PizzaCard/>} />
        <Route path="/personalizar-pizza" element={<PersonalizarPizza />} />
        <Route path="/resumen" element={<ResumenCompra />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    <Footer />
    </Router>

 
 );
}

export default App;


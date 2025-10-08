
import { Link } from 'react-router-dom';



function Header() {
  return (
<header>
  <nav className="main-nav">
    <div className="menu-container">
      <ul className="menu-izquierda">
        <li><a href="../html/registro.html">Iniciar sesión</a></li>
        <li><a href="../html/registro.html">Registrarse</a></li>
      </ul>
      <nav>
            <ul>
                <li><Link to="/home">Inicio</Link></li>
                <li><Link to="/about-us">Quienes Somos</Link></li> 
                 <li><Link to="/pizzas">Pizzas</Link></li>
                 <li><Link to="/personalizar-pizza">Personalizar</Link></li>
                <li><Link to="/contact">Contacto</Link></li> 
            </ul>
        </nav>
    </div>
  </nav>
</header>
  )
}
export default Header
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Barra de navegación principal.
 * Permite al usuario moverse entre las 4 secciones de la app.
 */
function Navbar() {
    return (
        <nav className="navbar">
            <span className="navbar-brand"> Simpsons App</span>
            <ul className="navbar-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/characters">Characters</Link></li>
                <li><Link to="/episodes">Episodes</Link></li>
                <li><Link to="/locations">Locations</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;
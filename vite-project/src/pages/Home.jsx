import React from 'react';
import { useNavigate } from 'react-router-dom';
import simpsonsLogo from '../assets/images/simpsonsLogo.png';

/**
 * Página de inicio.
 * Muestra tres botones para navegar a las secciones principales.
 */
function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <h1 className="home-title">¡Welcome to the Simpsons App!</h1>
            <p className="home-subtitle">Select an option to explore:</p>
            <img src={simpsonsLogo} alt="The Simpsons" className="home-logo" />
            <div className="home-buttons">
                {/* Botón para ir a Personajes */}
                <button className="home-btn" onClick={() => navigate('/characters')}>
                    Characters
                </button>

                {/* Botón para ir a Episodios */}
                <button className="home-btn" onClick={() => navigate('/episodes')}>
                    Episodes
                </button>

                {/* Botón para ir a Localidades */}
                <button className="home-btn" onClick={() => navigate('/locations')}>
                    Locations
                </button>
            </div>
        </div>
    );
}

export default Home;
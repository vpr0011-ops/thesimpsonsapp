import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Characters from './pages/Characters.jsx';
import Episodes from './pages/Episodes.jsx';
import Locations from './pages/Locations.jsx';

/**
 * Componente raíz de la aplicación.
 * Define las rutas principales usando React Router.
 */
function App() {
    return (
        <Router>
            {/* Barra de navegación visible en todas las páginas */}
            <Navbar />

            {/* Definición de rutas */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/characters" element={<Characters />} />
                <Route path="/episodes" element={<Episodes />} />
                <Route path="/locations" element={<Locations />} />
            </Routes>
        </Router>
    );
}

export default App;
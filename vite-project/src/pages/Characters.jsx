import React, { useState, useEffect } from 'react';
import { fetchCharactersPage } from '../services/api';
import { usePagination } from '../hooks/usePagination';
import donut from '../assets/images/donas.png';

const PAGE_SIZE = 20;
const TOTAL_CHARACTERS = 1182;
const BASE_IMAGE_URL = 'https://cdn.thesimpsonsapi.com/500/character/';

/**
 * Página de Personajes.
 * - Grid paginado de 20 personajes por página.
 * - Botón "Obtener frase" que muestra un alert con una frase aleatoria.
 * - Las frases vienen directamente del objeto del personaje (campo phrases[]).
 * - Paginación con selector de página al final.
 */
function Characters() {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(false);
    const { currentPage, totalPages, setTotalPages, goNext, goPrev, goTo } = usePagination();

    // Establece el total de páginas una sola vez
    useEffect(() => {
        setTotalPages(Math.ceil(TOTAL_CHARACTERS / PAGE_SIZE));
    }, []);

    // Carga los personajes cuando cambia la página
    useEffect(() => {
        const load = async () => {
            setLoading(true);
            setCharacters([]);
            const data = await fetchCharactersPage(currentPage, PAGE_SIZE);
            setCharacters(data);
            setLoading(false);
        };
        load();
    }, [currentPage]);

    /**
     * Muestra una frase aleatoria del personaje en un alert.
     * Las frases están en el array phrases[] del objeto personaje.
     */
    const handleGetQuote = (character) => {
        const phrases = character.phrases || [];
        if (phrases.length === 0) {
            alert(`We couldn't find any phrase for: ${character.name}.`);
            return;
        }
        const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
        alert(`💬 ${character.name} says:\n\n"${randomPhrase}"`);
    };

    return (
        <div className="page-container">
            <h1 className="page-title">Characters</h1>

            {/* Indicador de carga con donut giratorio */}
            {loading && (
                <div className="loading-container">
                    <img src={donut} alt="Loading..." className="donut-spinner" />
                    <p className="loading-text">Loading characters...</p>
                </div>
            )}

            {/* Grid de personajes */}
            {!loading && (
                <div className="characters-grid">
                    {characters.map((character) => (
                        <div key={character.id} className="character-card">
                            <img
                                src={`${BASE_IMAGE_URL}${character.id}.webp`}
                                alt={character.name || `Personaje ${character.id}`}
                                className="character-image"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=?'; }}
                            />
                            <p className="character-name">
                                {character.name || `Character #${character.id}`}
                            </p>
                            <button
                                className="quote-btn"
                                onClick={() => handleGetQuote(character)}
                            >
                                Get phrase
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Paginación inferior */}
            {!loading && (
                <div className="pagination">
                    <button className="pagination-btn" onClick={goPrev} disabled={currentPage === 1}>
                        ← Previous
                    </button>
                    <select
                        className="pagination-select"
                        value={currentPage}
                        onChange={(e) => goTo(e.target.value)}
                    >
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <option key={page} value={page}>
                                Page {page} 
                            </option>
                        ))}
                    </select>
                    <button className="pagination-btn" onClick={goNext} disabled={currentPage === totalPages}>
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
}

export default Characters;
import React, { useState, useEffect } from 'react';
import { fetchEpisodesPage, getImageUrl } from '../services/api';
import { usePagination } from '../hooks/usePagination';
import donut from '../assets/images/donas.png';

/**
 * Página de Episodios.
 * - Grid de episodios en la mitad izquierda con imagen y nombre.
 * - Panel derecho fijo que muestra la sinopsis al pulsar "Ver resumen".
 * - Paginación con selector de página al final.
 */
function Episodes() {
    const [episodes, setEpisodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedEpisode, setSelectedEpisode] = useState(null);
    const { currentPage, totalPages, setTotalPages, goNext, goPrev, goTo } = usePagination();

    // Carga episodios cuando cambia la página
    useEffect(() => {
        const load = async () => {
            setLoading(true);
            setSelectedEpisode(null);
            const { episodes: data, totalPages: pages } = await fetchEpisodesPage(currentPage);
            setEpisodes(data);
            setTotalPages(pages);
            setLoading(false);
        };
        load();
    }, [currentPage]);

    return (
        <div className="page-container">
            <h1 className="page-title">Episodes</h1>

            {/* Indicador de carga con donut giratorio */}
            {loading ? (
                <div className="loading-container">
                    <img src={donut} alt="Loading..." className="donut-spinner" />
                    <p className="loading-text">Loading episodes...</p>
                </div>
            ) : (
                <>
                    {/* Layout de dos columnas */}
                    <div className="episodes-layout">
                        {/* Lista de episodios - mitad izquierda */}
                        <div className="episodes-list">
                            {episodes.map((episode) => (
                                <div key={episode.id} className="episode-card">
                                    <img
                                        src={getImageUrl(episode.image_path)}
                                        alt={episode.name}
                                        className="episode-image"
                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/200x120?text=No+Image'; }}
                                    />
                                    <p className="episode-name">
                                        S{episode.season} E{episode.episode_number} - {episode.name}
                                    </p>
                                    <button
                                        className="summary-btn"
                                        onClick={() => setSelectedEpisode(episode)}
                                    >
                                        Load resume
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Panel de detalle fijo - mitad derecha */}
                        <div className="episodes-summary-panel">
                            {selectedEpisode ? (
                                <>
                                    <h2 className="summary-title">{selectedEpisode.name}</h2>
                                    <p className="summary-season">
                                        Season {selectedEpisode.season} · Episode {selectedEpisode.episode_number}
                                        {selectedEpisode.airdate ? ` · ${selectedEpisode.airdate}` : ''}
                                    </p>
                                    <img
                                        src={getImageUrl(selectedEpisode.image_path)}
                                        alt={selectedEpisode.name}
                                        className="summary-image-detail"
                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/400x250?text=No+Image'; }}
                                    />
                                    <p className="summary-text">
                                        {selectedEpisode.synopsis || 'No description aviable.'}
                                    </p>
                                </>
                            ) : (
                                <div className="summary-placeholder">
                                    <p>Select an episode to load details.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Paginación inferior */}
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
                </>
            )}
        </div>
    );
}

export default Episodes;
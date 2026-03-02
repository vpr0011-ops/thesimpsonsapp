import React, { useState, useEffect } from 'react';
import { fetchLocationsPage, getImageUrl } from '../services/api';
import { usePagination } from '../hooks/usePagination';
import donut from '../assets/images/donas.png';

/**
 * Página de Localidades.
 * - Grid de todas las localidades con imagen y nombre.
 * - No es interactiva (solo visualización).
 * - Paginación con selector de página al final.
 */
function Locations() {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currentPage, totalPages, setTotalPages, goNext, goPrev, goTo } = usePagination();

    // Carga localidades cuando cambia la página
    useEffect(() => {
        const load = async () => {
            setLoading(true);
            const { locations: data, totalPages: pages } = await fetchLocationsPage(currentPage);
            setLocations(data);
            setTotalPages(pages);
            setLoading(false);
        };
        load();
    }, [currentPage]);

    return (
        <div className="page-container">
            <h1 className="page-title">Locations</h1>

            {/* Indicador de carga con donut giratorio */}
            {loading ? (
                <div className="loading-container">
                    <img src={donut} alt="Loading..." className="donut-spinner" />
                    <p className="loading-text">Loading locations...</p>
                </div>
            ) : (
                <>
                    {/* Grid de localidades */}
                    <div className="locations-grid">
                        {locations.map((loc) => (
                            <div key={loc.id} className="location-card">
                                <img
                                    src={getImageUrl(loc.image_path)}
                                    alt={loc.name}
                                    className="location-image"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/200x150?text=Sin+Imagen'; }}
                                />
                                <p className="location-name">{loc.name}</p>
                                {loc.use && <p className="location-use">{loc.use}</p>}
                            </div>
                        ))}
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

export default Locations;
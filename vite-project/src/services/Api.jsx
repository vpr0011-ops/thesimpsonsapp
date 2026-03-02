// ============================================
// SIMPSONS API - SERVICIO CENTRALIZADO
// Todas las llamadas a la API est�n aqu�,
// para mantener los componentes limpios.
// ============================================

const API_BASE = 'https://thesimpsonsapi.com/api';
const CDN_BASE = 'https://cdn.thesimpsonsapi.com/500';

// Construye la URL completa de una imagen a partir de su path relativo
export const getImageUrl = (path) => `${CDN_BASE}${path}`;

// ---- PERSONAJES ----

/**
 * Obtiene un personaje por su ID num�rico.
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
export async function fetchCharacterById(id) {
    try {
        const res = await fetch(`${API_BASE}/characters/${id}`);
        if (!res.ok) return null;
        const data = await res.json();
        return { ...data, id };
    } catch {
        return null;
    }
}

/**
 * Obtiene un bloque de 20 personajes para la p�gina indicada.
 * Usa IDs num�ricos correlativos (paginaci�n manual).
 * @param {number} page - P�gina actual (empieza en 1)
 * @param {number} pageSize - Personajes por p�gina (default 20)
 * @returns {Promise<Object[]>}
 */
export async function fetchCharactersPage(page, pageSize = 20) {
    const startId = (page - 1) * pageSize + 1;
    const ids = Array.from({ length: pageSize }, (_, i) => startId + i);

    const results = await Promise.allSettled(
        ids.map((id) => fetchCharacterById(id))
    );

    return results
        .map((result) => {
            if (result.status === 'fulfilled' && result.value) {
                return result.value;
            }
            return null;
        })
        .filter(Boolean);
}

// ---- EPISODIOS ----

/**
 * Obtiene la p�gina de episodios indicada.
 * La API devuelve 20 episodios por p�gina bajo la clave "results".
 * @param {number} page
 * @returns {Promise<{ episodes: Object[], totalPages: number }>}
 */
export async function fetchEpisodesPage(page = 1) {
    try {
        const res = await fetch(`${API_BASE}/episodes?page=${page}`);
        if (!res.ok) throw new Error('Error al cargar episodios');
        const data = await res.json();
        return {
            episodes: data.results || [],
            totalPages: data.pages || 1,
        };
    } catch (error) {
        console.error('fetchEpisodesPage:', error);
        return { episodes: [], totalPages: 1 };
    }
}

// ---- LOCALIDADES ----

/**
 * Obtiene la p�gina de localidades indicada.
 * La API devuelve 20 localidades por p�gina bajo la clave "results".
 * @param {number} page
 * @returns {Promise<{ locations: Object[], totalPages: number }>}
 */
export async function fetchLocationsPage(page = 1) {
    try {
        const res = await fetch(`${API_BASE}/locations?page=${page}`);
        if (!res.ok) throw new Error('Error al cargar localidades');
        const data = await res.json();
        return {
            locations: data.results || [],
            totalPages: data.pages || 1,
        };
    } catch (error) {
        console.error('fetchLocationsPage:', error);
        return { locations: [], totalPages: 1 };
    }
}
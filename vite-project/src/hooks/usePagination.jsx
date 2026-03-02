import { useState } from 'react';

/**
 * Hook reutilizable para gestionar la paginación.
 * Devuelve la página actual, total de páginas, y funciones para navegar.
 */
export function usePagination(initialPage = 1) {
    const [currentPage, setCurrentPage] = useState(initialPage);
    const [totalPages, setTotalPages] = useState(1);

    const goNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
    const goPrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
    const goTo = (page) => setCurrentPage(Number(page));

    return { currentPage, totalPages, setTotalPages, goNext, goPrev, goTo };
}
/**
 * Data Handlers Module
 * Handles Pagination, Search, and Filtering
 */

export let currentPage = 1;
export const itemsPerPage = 20;

export function setPage(page) {
    currentPage = page;
}

export function refreshPagination() {
    const container = document.querySelector('.data-table tbody') || 
                      document.querySelector('.grid-3') || 
                      document.querySelector('.gallery-admin-grid') || 
                      document.querySelector('.message-list');
    
    if (!container) return;

    const allItems = Array.from(container.children);
    const visibleItems = allItems.filter(item => !item.hasAttribute('data-filtered-out'));
    
    let totalPages = Math.ceil(visibleItems.length / itemsPerPage);
    if (totalPages < 1) totalPages = 1;
    if (currentPage > totalPages) currentPage = totalPages;

    // Hide everything
    allItems.forEach(item => item.style.display = 'none');

    // Show items for current page
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    visibleItems.forEach((item, index) => {
        if (index >= start && index < end) {
            item.style.display = '';
        }
    });

    // Update UI
    const pagContainer = document.querySelector('.pagination');
    if (!pagContainer) return;

    pagContainer.innerHTML = '';
    
    const prevBtn = document.createElement('button');
    prevBtn.className = 'pagination-btn';
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; refreshPagination(); } };
    pagContainer.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = `pagination-btn ${i === currentPage ? 'active' : ''}`;
        btn.textContent = i;
        btn.onclick = () => { currentPage = i; refreshPagination(); };
        pagContainer.appendChild(btn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'pagination-btn';
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; refreshPagination(); } };
    pagContainer.appendChild(nextBtn);
}

export function initSearch() {
    const searchInput = document.querySelector('.topbar-search input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const container = document.querySelector('.data-table tbody') || 
                          document.querySelector('.grid-3') || 
                          document.querySelector('.gallery-admin-grid') || 
                          document.querySelector('.message-list');
        
        if (!container) return;

        Array.from(container.children).forEach(item => {
            if (item.textContent.toLowerCase().includes(query)) {
                item.removeAttribute('data-filtered-out');
            } else {
                item.setAttribute('data-filtered-out', '');
            }
        });
        
        currentPage = 1;
        refreshPagination();
    });
}

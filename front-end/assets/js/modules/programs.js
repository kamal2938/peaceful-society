import { apiClient } from '../api-client.js';

export async function initPrograms() {
    const programsGrid = document.getElementById('dynamic-programs-grid');
    if (!programsGrid) return;

    try {
        const res = await apiClient.getPrograms();
        if (res && res.status === 'success' && Array.isArray(res.data) && res.data.length > 0) {
            programsGrid.innerHTML = '';
            res.data.forEach(prog => {
                // Only show active programs on frontend
                if (prog.status === 'Inactive') return;

                const cat = prog.category || '';
                let iconClass = 'fa-graduation-cap'; // Default
                
                if (cat.includes('Education')) iconClass = 'fa-graduation-cap';
                else if (cat.includes('Charity') || cat.includes('Welfare')) iconClass = 'fa-hand-holding-heart';
                else if (cat.includes('Dawah')) iconClass = 'fa-bullhorn';
                else if (cat.includes('Community')) iconClass = 'fa-users';

                const card = document.createElement('div');
                const isSubpage = programsGrid.classList.contains('grid-2');
                
                card.className = isSubpage 
                    ? 'card program-card fade-in visible p-6' 
                    : 'card program-card fade-in visible';

                card.innerHTML = `
                    <div class="card-icon ${isSubpage ? 'icon-lg' : ''}"><i class="fas ${iconClass}"></i></div>
                    <h3 class="card-title ${isSubpage ? 'title-lg' : ''}">${prog.title}</h3>
                    <p class="card-text">${prog.description}</p>
                    ${isSubpage ? '<div class="mt-4"><span class="badge badge-primary">' + prog.category + '</span></div>' : ''}
                `;
                programsGrid.appendChild(card);
            });
        }
    } catch (err) {
        console.error('Programs module error:', err);
    }
}

import { apiClient } from '../api-client.js';

export async function initTeam() {
    console.log('Team Module Initializing...');
    const teamGrid = document.getElementById('dynamic-team-grid');
    if (!teamGrid) return;


    try {
        const res = await apiClient.getTeam();
        console.log('Team API Response:', res);
        
        if (res && res.status === 'success' && Array.isArray(res.data) && res.data.length > 0) {
            teamGrid.innerHTML = '';
            res.data.forEach(member => {
                const card = document.createElement('div');
                card.className = 'card team-card fade-in visible'; 
                card.innerHTML = `
                    <div class="team-avatar"><i class="fas fa-user"></i></div>
                    <h4 class="team-name">${member.name}</h4>
                    <p class="team-role">${member.role}</p>
                `;
                teamGrid.appendChild(card);
            });
            console.log(`Successfully rendered ${res.data.length} team members.`);
        } else {
            console.warn('Team data is empty or invalid status:', res);
        }
    } catch (err) {
        console.error('CRITICAL: Error in Team Module:', err);
    }
}

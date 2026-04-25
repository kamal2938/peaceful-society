import * as api from '../../api.js';
import { updateCounts } from '../stats.js';
import { showToast, openModal, closeModal, showConfirm } from '../ui.js';
import { refreshPagination } from '../data-handlers.js';

export async function initTeam() {
    if (!window.location.pathname.includes('team.html')) return;

    await loadTeam();

    const addMemberForm = document.getElementById('add-member-form');
    if (addMemberForm) {
        addMemberForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                name: document.getElementById('new-member-name').value.trim(),
                role: document.getElementById('new-member-role').value.trim()
            };
            const res = await api.team.create(data);
            if (res?.status === 'success') {
                closeModal('add-member-modal');
                addMemberForm.reset();
                showToast('success', 'Member Added', 'New leader added to team.');
                loadTeam();
            }
        });
    }

    const editMemberSave = document.getElementById('edit-member-save');
    if (editMemberSave) {
        editMemberSave.addEventListener('click', async () => {
            const data = {
                id: document.getElementById('edit-member-id').value,
                name: document.getElementById('edit-member-name').value.trim(),
                role: document.getElementById('edit-member-role').value.trim()
            };
            const res = await api.team.update(data);
            if (res?.status === 'success') {
                closeModal('edit-member-modal');
                showToast('success', 'Updated', 'Member info updated.');
                loadTeam();
            }
        });
    }
}

async function loadTeam() {
    const res = await api.team.list();
    if (res?.status === 'success') {
        const grid = document.getElementById('team-grid');
        if (!grid) return;
        
        grid.innerHTML = '';
        res.data.forEach(member => {
            const card = document.createElement('div');
            card.className = 'card team-card fade-in visible';
            card.innerHTML = `
                <div class="card-body text-center">
                    <div class="team-avatar mx-auto mb-4" style="width:80px; height:80px; font-size:2rem;"><i class="fas fa-user"></i></div>
                    <h3 class="team-name mb-1">${member.name}</h3>
                    <p class="team-role text-muted mb-4">${member.role}</p>
                    <div class="flex items-center justify-center gap-2">
                        <button class="btn btn-outline py-1 px-3" data-action="edit-member"><i class="fas fa-edit"></i> Edit</button>
                        <button class="btn btn-outline-danger py-1 px-3 text-error" data-action="delete-member"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
            
            // Wire buttons
            card.querySelector('[data-action="edit-member"]').onclick = () => {
                document.getElementById('edit-member-id').value = member.id;
                document.getElementById('edit-member-name').value = member.name;
                document.getElementById('edit-member-role').value = member.role;
                openModal('edit-member-modal');
            };
            
            card.querySelector('[data-action="delete-member"]').onclick = () => {
                showConfirm(`Remove ${member.name} from team?`, async () => {
                    const res = await api.team.delete(member.id);
                    if (res?.status === 'success') {
                        card.remove();
                        showToast('success', 'Removed', 'Member removed.');
                        updateCounts();
                    }
                });
            };
        });
        updateCounts();
        refreshPagination();
    }
}

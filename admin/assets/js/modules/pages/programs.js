import * as api from '../../api.js';
import { updateCounts } from '../stats.js';
import { showToast, openModal, closeModal, showConfirm } from '../ui.js';
import { refreshPagination } from '../data-handlers.js';

export async function initPrograms() {
    if (!window.location.pathname.includes('programs.html')) return;

    await loadPrograms();

    const addProgForm = document.getElementById('add-program-form');
    if (addProgForm) {
        addProgForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                title: document.getElementById('new-prog-name').value.trim(),
                description: document.getElementById('new-prog-desc').value.trim(),
                category: document.getElementById('new-prog-cat').value,
                status: document.getElementById('new-prog-status').value
            };
            const res = await api.programs.create(data);
            if (res?.status === 'success') {
                closeModal('add-program-modal');
                addProgForm.reset();
                showToast('success', 'Program Added', 'New program created.');
                loadPrograms();
            }
        });
    }

    const editProgSave = document.getElementById('edit-program-save');
    if (editProgSave) {
        editProgSave.addEventListener('click', async () => {
            const data = {
                id: document.getElementById('edit-prog-id').value,
                title: document.getElementById('edit-prog-name').value.trim(),
                description: document.getElementById('edit-prog-desc').value.trim(),
                category: document.getElementById('edit-prog-cat').value,
                status: document.getElementById('edit-prog-status').value
            };
            const res = await api.programs.update(data);
            if (res?.status === 'success') {
                closeModal('edit-program-modal');
                showToast('success', 'Updated', 'Program updated successfully.');
                loadPrograms();
            }
        });
    }
}

async function loadPrograms() {
    const res = await api.programs.list();
    if (res?.status === 'success') {
        const grid = document.querySelector('.grid-3');
        if (!grid) return;
        if (res.data.length === 0) {
            grid.innerHTML = '<div class="col-span-full text-center py-12"><div class="text-muted-lg mb-4"><i class="fas fa-folder-open fa-3x"></i></div><h3>No programs found</h3><p class="text-muted">Click "Add Program" to create your first one.</p></div>';
            return;
        }
        grid.innerHTML = '';
        res.data.forEach(prog => {
            const card = document.createElement('div');
            card.setAttribute('data-program-item', '');
            card.setAttribute('data-id', prog.id);
            card.className = 'card fade-in visible';
            
            const iconClass = {
                'Education': 'fa-graduation-cap',
                'Charity': 'fa-hand-holding-heart',
                'Dawah': 'fa-bullhorn',
                'Community': 'fa-users'
            }[prog.category] || 'fa-graduation-cap';

            const statusBadge = prog.status === 'Active' ? 'success' : 'warning';

            card.innerHTML = `
                <div class="card-body">
                    <div class="flex items-center justify-between mb-4">
                        <div class="prog-card-icon bg-primary-50 text-primary"><i class="fas ${iconClass}"></i></div>
                        <span class="badge badge-${statusBadge}">${prog.status}</span>
                    </div>
                    <h3 class="prog-card-title mb-2" data-field="prog-name">${prog.title}</h3>
                    <p class="prog-card-desc text-muted mb-4" data-field="prog-desc">${prog.description}</p>
                    <div class="prog-card-footer flex items-center justify-between">
                        <span class="text-muted font-medium"><i class="fas fa-tag mr-1"></i> ${prog.category}</span>
                        <div class="flex gap-1">
                            <button class="action-btn" data-action="edit-program" title="Edit"><i class="fas fa-edit"></i></button>
                            <button class="action-btn danger" data-action="delete-program" title="Delete"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `;
            grid.appendChild(card);
            wireProgramCard(card, prog);
        });
        updateCounts();
        refreshPagination();
    }
}

function wireProgramCard(card, prog) {
    const editBtn = card.querySelector('[data-action="edit-program"]');
    const deleteBtn = card.querySelector('[data-action="delete-program"]');
    
    if (editBtn) {
        editBtn.onclick = () => {
            document.getElementById('edit-prog-id').value = prog.id;
            document.getElementById('edit-prog-name').value = prog.title;
            document.getElementById('edit-prog-desc').value = prog.description;
            document.getElementById('edit-prog-cat').value = prog.category || 'Education';
            document.getElementById('edit-prog-status').value = prog.status || 'Active';
            openModal('edit-program-modal');
        };
    }
    
    if (deleteBtn) {
        deleteBtn.onclick = () => {
            showConfirm('Delete this program?', async () => {
                const res = await api.programs.delete(prog.id);
                if (res?.status === 'success') {
                    card.remove();
                    showToast('success', 'Deleted', 'Program removed.');
                    updateCounts();
                    refreshPagination();
                }
            });
        };
    }
}

import * as api from '../../api.js';
import { updateCounts } from '../stats.js';
import { showToast, openModal, closeModal, showConfirm } from '../ui.js';
import { refreshPagination } from '../data-handlers.js';

export async function initNotices() {
    if (!window.location.pathname.includes('notices.html')) return;

    await loadNotices();

    const addNoticeForm = document.getElementById('add-notice-form');
    if (addNoticeForm) {
        addNoticeForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                title: document.getElementById('new-notice-title').value.trim(),
                content: 'Community update from Peaceful Society.' // Placeholder
            };
            const res = await api.notices.create(data);
            if (res?.status === 'success') {
                closeModal('add-notice-modal');
                addNoticeForm.reset();
                showToast('success', 'Published', 'Notice is now live.');
                loadNotices();
            }
        });
    }
}

async function loadNotices() {
    const res = await api.notices.list();
    if (res?.status === 'success') {
        const tb = document.querySelector('.data-table tbody');
        if (!tb) return;
        if (res.data.length === 0) {
            tb.innerHTML = '<tr><td colspan="6" class="text-center py-8 text-muted">No notices published yet.</td></tr>';
            return;
        }
        tb.innerHTML = '';
        res.data.forEach(notice => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-id', notice.id);
            tr.innerHTML = `
                <td class="font-semibold text-secondary" data-field="notice-title">${notice.title}</td>
                <td data-field="notice-date">${new Date(notice.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                <td data-field="notice-cat"><span class="badge badge-accent">Community</span></td>
                <td><span class="badge badge-success">Published</span></td>
                <td class="text-center">Public</td>
                <td>
                    <button class="action-btn" data-action="edit-notice" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="action-btn" data-action="view-notice" title="View"><i class="fas fa-eye"></i></button>
                    <button class="action-btn danger" data-action="delete-notice" title="Delete"><i class="fas fa-trash"></i></button>
                </td>
            `;
            tb.appendChild(tr);
            wireNoticeRow(tr);
        });
        updateCounts();
        refreshPagination();
    }
}

function wireNoticeRow(row) {
    const deleteBtn = row.querySelector('[data-action="delete-notice"]');
    const viewBtn = row.querySelector('[data-action="view-notice"]');
    
    if (deleteBtn) {
        deleteBtn.onclick = () => {
            const title = row.querySelector('[data-field="notice-title"]').textContent.trim();
            const id = row.getAttribute('data-id');
            showConfirm(`Delete notice <strong>${title}</strong>?`, async () => {
                const res = await api.notices.delete(id);
                if (res?.status === 'success') {
                    row.remove();
                    showToast('success', 'Deleted', 'Notice removed.');
                    updateCounts();
                    refreshPagination();
                }
            });
        };
    }
    
    if (viewBtn) {
        viewBtn.onclick = () => {
            document.getElementById('view-notice-title').textContent = row.querySelector('[data-field="notice-title"]').textContent;
            document.getElementById('view-notice-meta').textContent = 'Community Notice';
            openModal('view-notice-modal');
        };
    }
}

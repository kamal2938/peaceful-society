import * as api from '../../api.js';
import { updateCounts } from '../stats.js';
import { showToast, openModal, closeModal, showConfirm } from '../ui.js';
import { refreshPagination } from '../data-handlers.js';

export async function initUsers() {
    if (!window.location.pathname.includes('users.html')) return;

    await loadUsers();

    const addUserForm = document.getElementById('add-user-form');
    if (addUserForm) {
        addUserForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                name: document.getElementById('new-user-name').value.trim(),
                email: document.getElementById('new-user-email').value.trim(),
                password: 'password123',
                role: document.getElementById('new-user-role').value
            };
            const res = await api.users.create(data);
            if (res?.status === 'success') {
                closeModal('add-user-modal');
                addUserForm.reset();
                showToast('success', 'User Added', 'User created successfully.');
                loadUsers();
            } else {
                showToast('error', 'Error', res?.message || 'Failed to add user');
            }
        });
    }

    const editUserSave = document.getElementById('edit-user-save');
    if (editUserSave) {
        editUserSave.addEventListener('click', async () => {
            const data = {
                id: document.getElementById('edit-user-id').value,
                name: document.getElementById('edit-user-name').value.trim(),
                email: document.getElementById('edit-user-email').value.trim(),
                role: document.getElementById('edit-user-role').value
            };
            const res = await api.users.update(data);
            if (res?.status === 'success') {
                closeModal('edit-user-modal');
                showToast('success', 'Updated', 'User updated successfully.');
                loadUsers();
            }
        });
    }
}

async function loadUsers() {
    const res = await api.users.list();
    if (res?.status === 'success') {
        const tb = document.querySelector('.data-table tbody');
        if (!tb) return;
        if (res.data.length === 0) {
            tb.innerHTML = '<tr><td colspan="6" class="text-center py-8 text-muted">No users found.</td></tr>';
            return;
        }
        tb.innerHTML = '';
        res.data.forEach(user => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-id', user.id);
            tr.innerHTML = `
                <td class="font-semibold text-secondary" data-field="name">${user.name}</td>
                <td data-field="email">${user.email}</td>
                <td data-field="role"><span class="badge ${user.role === 'admin' ? 'badge-primary' : 'badge-info'}">${user.role}</span></td>
                <td><span class="badge badge-success">Active</span></td>
                <td>${new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                <td>
                    <button class="action-btn" data-action="edit-user" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="action-btn danger" data-action="delete-user" title="Delete"><i class="fas fa-trash"></i></button>
                </td>
            `;
            tb.appendChild(tr);
            wireUserRow(tr);
        });
        updateCounts();
        refreshPagination();
    }
}

function wireUserRow(row) {
    const editBtn = row.querySelector('[data-action="edit-user"]');
    const deleteBtn = row.querySelector('[data-action="delete-user"]');
    
    if (editBtn) {
        editBtn.onclick = () => {
            document.getElementById('edit-user-id').value = row.getAttribute('data-id');
            document.getElementById('edit-user-name').value = row.querySelector('[data-field="name"]').textContent.trim();
            document.getElementById('edit-user-email').value = row.querySelector('[data-field="email"]').textContent.trim();
            document.getElementById('edit-user-role').value = row.querySelector('[data-field="role"]').textContent.trim().toLowerCase();
            openModal('edit-user-modal');
        };
    }
    
    if (deleteBtn) {
        deleteBtn.onclick = () => {
            const name = row.querySelector('[data-field="name"]').textContent.trim();
            const id = row.getAttribute('data-id');
            showConfirm(`Delete user <strong>${name}</strong>?`, async () => {
                const res = await api.users.delete(id);
                if (res?.status === 'success') {
                    row.remove();
                    showToast('success', 'Deleted', 'User removed.');
                    updateCounts();
                    refreshPagination();
                }
            });
        };
    }
}

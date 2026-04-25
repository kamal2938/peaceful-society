import * as api from '../../api.js';
import { updateCounts } from '../stats.js';
import { showToast, openModal, closeModal, showConfirm } from '../ui.js';
import { refreshPagination } from '../data-handlers.js';

export async function initMessages() {
    if (!window.location.pathname.includes('messages.html')) return;

    await loadMessages();

    const replyBtn = document.getElementById('send-reply-btn');
    if (replyBtn) {
        replyBtn.addEventListener('click', () => {
            const txt = document.getElementById('reply-text').value.trim();
            if (!txt) {
                showToast('error', 'Error', 'Reply cannot be empty.');
                return;
            }
            closeModal('view-message-modal');
            showToast('success', 'Reply Sent', 'Your reply has been sent.');
        });
    }
}

async function loadMessages() {
    const res = await api.messages.list();
    if (res?.status === 'success') {
        const list = document.querySelector('.message-list');
        if (!list) return;
        if (res.data.length === 0) {
            list.innerHTML = '<div class="text-center py-12 text-muted"><i class="fas fa-inbox fa-3x mb-3"></i><p>Your inbox is empty.</p></div>';
            return;
        }
        list.innerHTML = '';
        res.data.forEach(msg => {
            const item = document.createElement('div');
            item.setAttribute('data-id', msg.id);
            item.className = 'message-item';
            item.innerHTML = `
                <div class="message-avatar">${msg.name.charAt(0).toUpperCase()}</div>
                <div class="message-content">
                    <div class="message-sender">${msg.name}</div>
                    <div class="message-subject" data-field="msg-subject">${msg.email}</div>
                    <div class="message-preview" data-field="msg-body">${msg.message}</div>
                </div>
                <div class="message-time">${new Date(msg.created_at).toLocaleDateString()}</div>
                <button class="message-action-btn danger" data-action="delete-message" title="Delete"><i class="fas fa-trash"></i></button>
            `;
            list.appendChild(item);
            wireMessageItem(item);
        });
        updateCounts();
        refreshPagination();
    }
}

function wireMessageItem(item) {
    const deleteBtn = item.querySelector('[data-action="delete-message"]');
    if (deleteBtn) {
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            const id = item.getAttribute('data-id');
            showConfirm('Delete this message?', async () => {
                const res = await api.messages.delete(id);
                if (res?.status === 'success') {
                    item.remove();
                    showToast('success', 'Deleted', 'Message removed.');
                    updateCounts();
                    refreshPagination();
                }
            });
        };
    }
    
    item.onclick = () => {
        document.getElementById('view-msg-sender').textContent = `From: ${item.querySelector('.message-sender').textContent}`;
        document.getElementById('view-msg-subject').textContent = item.querySelector('[data-field="msg-subject"]').textContent;
        document.getElementById('view-msg-body').textContent = item.querySelector('[data-field="msg-body"]').textContent;
        openModal('view-message-modal');
    };
}

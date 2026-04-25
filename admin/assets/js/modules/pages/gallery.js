import * as api from '../../api.js';
import { updateCounts } from '../stats.js';
import { showToast, showConfirm } from '../ui.js';
import { refreshPagination } from '../data-handlers.js';

export async function initGallery() {
    if (!window.location.pathname.includes('gallery.html')) return;

    await loadGallery();

    const fileInput = document.getElementById('gallery-file-input');
    if (fileInput) {
        fileInput.addEventListener('change', async function() {
            if (this.files.length) {
                const formData = new FormData();
                formData.append('image', this.files[0]);
                formData.append('caption', 'Uploaded via Admin');
                
                const res = await api.gallery.upload(formData);
                if (res?.status === 'success') {
                    showToast('success', 'Uploaded', 'Image added to gallery.');
                    loadGallery();
                } else {
                    showToast('error', 'Upload Failed', res?.message || 'Error uploading image');
                }
            }
        });
    }
}

async function loadGallery() {
    const res = await api.gallery.list();
    if (res?.status === 'success') {
        const grid = document.querySelector('.gallery-admin-grid');
        if (!grid) return;
        if (res.data.length === 0) {
            grid.innerHTML = '<div class="col-span-full text-center py-12 text-muted"><i class="fas fa-images fa-3x mb-3"></i><p>No images in gallery.</p></div>';
            return;
        }
        grid.innerHTML = '';
        res.data.forEach(img => {
            const item = document.createElement('div');
            item.setAttribute('data-gallery-item', '');
            item.setAttribute('data-id', img.id);
            item.className = 'gallery-admin-item fade-in visible';
            item.innerHTML = `
                <img src="../${img.image_path}" alt="${img.caption || 'Gallery Image'}">
                <div class="gallery-admin-actions">
                    <button class="gallery-admin-action-btn" data-action="edit-gallery" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="gallery-admin-action-btn danger" data-action="delete-gallery" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            `;
            grid.appendChild(item);
            wireGalleryItem(item);
        });
        updateCounts();
        refreshPagination();
    }
}

function wireGalleryItem(item) {
    const deleteBtn = item.querySelector('[data-action="delete-gallery"]');
    if (deleteBtn) {
        deleteBtn.onclick = () => {
            const id = item.getAttribute('data-id');
            showConfirm('Delete this image?', async () => {
                const res = await api.gallery.delete(id);
                if (res?.status === 'success') {
                    item.remove();
                    showToast('success', 'Deleted', 'Image removed from gallery.');
                    updateCounts();
                    refreshPagination();
                }
            });
        };
    }
}

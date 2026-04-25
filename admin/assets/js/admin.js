import * as api from './api.js';
import { getTheme, applyTheme, showToast, openModal, closeModal, showConfirm, initAnimations, initSidebar } from './modules/ui.js';
import { updateCounts, initCounters, initCharts } from './modules/stats.js';
import { initSearch, refreshPagination } from './modules/data-handlers.js';

import { initUsers } from './modules/pages/users.js';
import { initPrograms } from './modules/pages/programs.js';
import { initNotices } from './modules/pages/notices.js';
import { initGallery } from './modules/pages/gallery.js';
import { initMessages } from './modules/pages/messages.js';
import { initTeam } from './modules/pages/team.js';

// Make globals available to inline HTML onclick attributes
window.showToast = showToast;
window.openModal = openModal;
window.closeModal = closeModal;
window.showConfirm = showConfirm;

(async function() {
    'use strict';

    // Auth Check
    const authStatus = await api.auth.status();
    if (!authStatus || authStatus.status !== 'success' || authStatus.data.role !== 'admin') {
        window.location.href = '../front-end/login.html';
        return;
    }

    // Initialize UI features
    applyTheme(getTheme());
    initSidebar();
    initAnimations();

    /* Logo Management */
    function applyCustomLogo() {
        const customLogo = localStorage.getItem('ps-admin-logo');
        if (customLogo) {
            document.querySelectorAll('.sidebar-logo, #logo-preview-box').forEach(box => {
                box.innerHTML = `<img src="${customLogo}" alt="Logo" style="max-width:100%; height:auto;">`;
                box.style.background = 'none';
            });
        }
    }
    applyCustomLogo();

    const logoUpload = document.getElementById('logo-upload');
    if (logoUpload) {
        logoUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            if (file.type !== 'image/png') {
                showToast('error', 'Invalid Format', 'Please upload a PNG image.');
                return;
            }
            const reader = new FileReader();
            reader.onload = function(event) {
                const dataUrl = event.target.result;
                localStorage.setItem('ps-admin-logo', dataUrl);
                applyCustomLogo();
                showToast('success', 'Success', 'Organization logo updated.');
            };
            reader.readAsDataURL(file);
        });
    }

    /* Active link handling */
    const page = window.location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('.sidebar-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === page);
    });

    /* Settings Theme & Sidebar switches */
    const themeSwitch = document.querySelector('.theme-toggle-switch');
    if (themeSwitch) {
        themeSwitch.checked = (getTheme() === 'dark');
        themeSwitch.addEventListener('change', function() {
            applyTheme(this.checked ? 'dark' : 'light');
        });
    }

    const sidebarSwitch = document.querySelector('.sidebar-toggle-switch');
    if (sidebarSwitch) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebarSwitch.checked = sidebar.classList.contains('collapsed');
            sidebarSwitch.addEventListener('change', function() {
                if (this.checked) {
                    sidebar.classList.add('collapsed');
                    document.documentElement.classList.add('side-collapsed');
                    localStorage.setItem('ps-sidebar', 'collapsed');
                } else {
                    sidebar.classList.remove('collapsed');
                    document.documentElement.classList.remove('side-collapsed');
                    localStorage.setItem('ps-sidebar', 'expanded');
                }
            });
        }
    }

    /* Filters (Gallery, Role, Status) */
    const tb = document.querySelector('.data-table tbody');
    function applyFilters(selectId, rowSelector, matchFn) {
        const select = document.getElementById(selectId);
        if (select) {
            select.addEventListener('change', function() {
                const v = this.value;
                document.querySelectorAll(rowSelector).forEach(item => {
                    if (!v || matchFn(item, v)) { 
                        item.removeAttribute('data-filtered-out'); 
                    } else { 
                        item.setAttribute('data-filtered-out', ''); 
                    }
                });
                refreshPagination();
            });
        }
    }

    applyFilters('gallery-category-filter', '[data-gallery-item]', (item, v) => (item.getAttribute('data-category') || '') === v);
    if (tb) {
        applyFilters('role-filter', '.data-table tbody tr', (row, v) => row.textContent.includes(v));
        applyFilters('status-filter', '.data-table tbody tr', (row, v) => row.textContent.includes(v));
    }

    // Modal backdrop cleanup
    document.querySelectorAll('.modal-overlay').forEach(o => {
        o.addEventListener('click', e => {
            if (e.target === o) {
                o.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    });

    /* Search & Handlers */
    initSearch();

    /* Init Core Modules */
    await updateCounts();
    initCounters();
    initCharts();

    await Promise.all([
        initUsers(),
        initPrograms(),
        initNotices(),
        initGallery(),
        initMessages(),
        initTeam()
    ]);

    /* Settings Form Actions */
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const oldTxt = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            btn.disabled = true;
            setTimeout(() => {
                showToast('success', 'Profile Saved', 'Your profile has been updated.');
                btn.innerHTML = oldTxt;
                btn.disabled = false;
            }, 800);
        });
    }

    const passwordForm = document.getElementById('password-form');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const cur = document.getElementById('current-password').value;
            const nw = document.getElementById('new-password').value;
            const conf = document.getElementById('confirm-password').value;
            if (!cur || !nw || !conf) { showToast('error', 'Error', 'All password fields required.'); return; }
            if (nw !== conf) { showToast('error', 'Mismatch', 'New passwords do not match.'); return; }
            if (nw.length < 6) { showToast('warning', 'Weak', 'Password must be at least 6 characters.'); return; }
            passwordForm.reset();
            showToast('success', 'Password Changed', 'Your password has been updated.');
        });
    }

    document.querySelectorAll('.notif-toggle').forEach(sw => {
        sw.addEventListener('change', function() {
            const label = this.closest('.settings-row').querySelector('h4').textContent;
            showToast('info', 'Setting Updated', label + ' ' + (this.checked ? 'enabled' : 'disabled') + '.');
        });
    });

    /* Dashboard Quick Actions */
    const qaLinks = {
        'qa-add-program': 'programs.html',
        'qa-create-notice': 'notices.html',
        'qa-upload-image': 'gallery.html',
        'qa-manage-users': 'users.html'
    };
    Object.keys(qaLinks).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', () => window.location.href = qaLinks[id]);
    });

    /* Logout */
    const profileBtn = document.querySelector('.topbar-profile');
    if (profileBtn) {
        profileBtn.style.cursor = 'pointer';
        profileBtn.title = 'Click to Logout';
        profileBtn.addEventListener('click', () => {
            showConfirm('Logout from Admin Panel?', async () => {
                const res = await api.auth.logout();
                if (res?.status === 'success') {
                    window.location.href = '../front-end/login.html';
                }
            });
        });
    }

})();

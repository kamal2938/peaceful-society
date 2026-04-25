/**
 * Stats Module
 * Handles counters, charts, and global count updates
 */
import * as api from '../api.js';

export async function updateCounts() {
    try {
        const [usersRes, progsRes, noticesRes, galRes, msgRes, teamRes] = await Promise.all([
            api.users.list(),
            api.programs.list(),
            api.notices.list(),
            api.gallery.list(),
            api.messages.list(),
            api.team.list()
        ]);

        const counts = {
            users: usersRes?.data?.length || 0,
            programs: progsRes?.data?.length || 0,
            notices: noticesRes?.data?.length || 0,
            gallery: galRes?.data?.length || 0,
            messages: msgRes?.data?.length || 0,
            team: teamRes?.data?.length || 0
        };

        // Update Sidebar Badges
        document.querySelectorAll('.sidebar-badge[id="side-users-count"]').forEach(el => el.textContent = counts.users);
        document.querySelectorAll('.sidebar-badge[id="side-programs-count"]').forEach(el => el.textContent = counts.programs);
        document.querySelectorAll('.sidebar-badge[id="side-notices-count"]').forEach(el => el.textContent = counts.notices);
        document.querySelectorAll('.sidebar-badge[id="side-gallery-count"]').forEach(el => el.textContent = counts.gallery);
        document.querySelectorAll('.sidebar-badge[id="side-messages-count"]').forEach(el => el.textContent = counts.messages);
        document.querySelectorAll('.sidebar-badge[id="side-team-count"]').forEach(el => el.textContent = counts.team);

        // Update Stat Cards (Dashboard)
        const statUsers = document.querySelector('.stat-card.stat-primary [data-count]');
        const statProgs = document.querySelector('.stat-card.stat-accent [data-count]');
        const statNotices = document.querySelector('.stat-card.stat-info [data-count]');
        const statMsgs = document.querySelector('.stat-card.stat-success [data-count]');

        if (statUsers) statUsers.setAttribute('data-count', counts.users);
        if (statProgs) statProgs.setAttribute('data-count', counts.programs);
        if (statNotices) statNotices.setAttribute('data-count', counts.notices);
        if (statMsgs) statMsgs.setAttribute('data-count', counts.messages);

        // Update Page-Specific Badges
        const pUser = document.getElementById('user-count-badge');
        const pProg = document.getElementById('prog-count-badge');
        const pNotice = document.getElementById('notice-count-badge');
        const pGal = document.getElementById('gallery-count-badge');
        const pMsg = document.getElementById('message-count-badge');

        if (pUser) pUser.textContent = counts.users;
        if (pProg) pProg.textContent = counts.programs;
        if (pNotice) pNotice.textContent = counts.notices;
        if (pGal) pGal.textContent = counts.gallery;
        if (pMsg) pMsg.textContent = counts.messages;
        
        // Also update any other elements with these IDs (just in case)
        ['users', 'programs', 'notices', 'gallery', 'messages', 'team'].forEach(key => {
            const el = document.getElementById(`${key}-count-badge`);
            if (el) el.textContent = counts[key];
        });

        return counts;
    } catch (error) {
        console.error("Failed to update counts:", error);
    }
}

export function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(el => {
                    const target = parseInt(el.getAttribute('data-count'), 10);
                    let start = null;
                    function step(timestamp) {
                        if (!start) start = timestamp;
                        const progress = Math.min((timestamp - start) / 1200, 1);
                        const current = Math.floor((1 - Math.pow(1 - progress, 3)) * target);
                        el.textContent = current.toLocaleString();
                        if (progress < 1) requestAnimationFrame(step);
                        else el.textContent = target.toLocaleString();
                    }
                    requestAnimationFrame(step);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });

    observer.observe(document.querySelector('.stats-grid') || document.body);
}

export function initCharts() {
    // Bar Chart Animation
    document.querySelectorAll('.bar[data-height]').forEach(bar => {
        bar.style.height = '0%';
        setTimeout(() => {
            bar.style.height = bar.getAttribute('data-height') + '%';
        }, 200);
    });
}

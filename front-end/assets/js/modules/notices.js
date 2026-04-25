import { apiClient } from '../api-client.js';

export async function initNotices() {
    const noticeList = document.getElementById('dynamic-notices-list');
    if (!noticeList) return;

    const res = await apiClient.getNotices();
    if (res.status === 'success' && res.data.length > 0) {
        noticeList.innerHTML = '';
        res.data.forEach(notice => {
            const date = new Date(notice.created_at);
            const item = document.createElement('div');
            item.className = 'notice-item fade-in visible';
            item.innerHTML = `
                <div class="notice-date">
                    <span class="day">${date.getDate()}</span>
                    <span class="month">${date.toLocaleString('en-US', { month: 'short' })}</span>
                </div>
                <div class="notice-content">
                    <h4 class="notice-title">${notice.title}</h4>
                    <p class="notice-meta">${notice.content.substring(0, 120)}...</p>
                </div>
                <a href="notice.html" class="notice-link"><span>View</span> <i class="fas fa-arrow-right"></i></a>
            `;
            noticeList.appendChild(item);
        });
    }
}

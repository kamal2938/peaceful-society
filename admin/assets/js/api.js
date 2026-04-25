/**
 * API Utility for Peaceful Society Admin
 * Handles all fetch requests to the PHP backend
 */

const BASE_URL = window.location.port === '5173' ? '/back-end/api/' : '../back-end/api/';

/**
 * Generic Fetch Helper
 */
async function apiRequest(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include'
    };

    if (data && method !== 'GET') {
        if (data instanceof FormData) {
            delete options.headers['Content-Type'];
            options.body = data;
        } else {
            options.body = JSON.stringify(data);
        }
    }

    try {
        const response = await fetch(BASE_URL + endpoint, options);
        const result = await response.json();
        
        if (response.status === 401) {
            // Unauthorized - redirect to login
            window.location.href = '../front-end/login.html';
            return null;
        }
        
        return result;
    } catch (error) {
        console.error(`API Error (${endpoint}):`, error);
        return { status: 'error', message: 'Network error or server unavailable' };
    }
}

/**
 * Authentication
 */
export const auth = {
    login: (email, password) => apiRequest('auth.php', 'POST', { email, password }),
    logout: () => apiRequest('auth.php', 'DELETE'),
    status: () => apiRequest('auth.php', 'GET')
};

/**
 * Users
 */
export const users = {
    list: () => apiRequest('users.php'),
    create: (data) => apiRequest('users.php', 'POST', data),
    update: (data) => apiRequest('users.php', 'PUT', data),
    delete: (id) => apiRequest('users.php', 'DELETE', { id })
};

/**
 * Programs
 */
export const programs = {
    list: () => apiRequest('programs.php'),
    create: (data) => apiRequest('programs.php', 'POST', data),
    update: (data) => apiRequest('programs.php', 'PUT', data),
    delete: (id) => apiRequest('programs.php', 'DELETE', { id })
};

/**
 * Notices
 */
export const notices = {
    list: () => apiRequest('notices.php'),
    create: (data) => apiRequest('notices.php', 'POST', data),
    delete: (id) => apiRequest('notices.php', 'DELETE', { id })
};

/**
 * Gallery
 */
export const gallery = {
    list: () => apiRequest('gallery.php'),
    upload: (formData) => apiRequest('gallery.php', 'POST', formData),
    delete: (id) => apiRequest('gallery.php', 'DELETE', { id })
};

/**
 * Team
 */
export const team = {
    list: () => apiRequest('team.php'),
    create: (data) => apiRequest('team.php', 'POST', data),
    update: (data) => apiRequest('team.php', 'PUT', data),
    delete: (id) => apiRequest('team.php', 'DELETE', { id })
};

/**
 * Messages
 */
export const messages = {
    list: () => apiRequest('messages.php'),
    delete: (id) => apiRequest('messages.php', 'DELETE', { id })
};

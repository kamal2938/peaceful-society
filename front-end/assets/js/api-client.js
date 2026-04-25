import { API_BASE_URL } from './config.js';

const API_BASE = API_BASE_URL;

export const apiClient = {
    /**
     * Submit Contact Message
     */
    sendMessage: async (data) => {
        try {
            const response = await fetch(API_BASE + 'messages.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
                credentials: 'include'
            });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to connect to server' };
        }
    },

    /**
     * Fetch Programs
     */
    getPrograms: async () => {
        try {
            const response = await fetch(API_BASE + 'programs.php', { credentials: 'include' });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to fetch programs' };
        }
    },

    /**
     * Fetch Notices
     */
    getNotices: async () => {
        try {
            const response = await fetch(API_BASE + 'notices.php', { credentials: 'include' });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to fetch notices' };
        }
    },

    /**
     * Fetch Gallery
     */
    getGallery: async () => {
        try {
            const response = await fetch(API_BASE + 'gallery.php', { credentials: 'include' });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to fetch gallery' };
        }
    },

    /**
     * Fetch Team
     */
    getTeam: async () => {
        try {
            const response = await fetch(API_BASE + 'team.php', { credentials: 'include' });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to fetch team' };
        }
    },

    /**
     * Register User
     */
    register: async (data) => {
        try {
            const response = await fetch(API_BASE + 'register.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
                credentials: 'include'
            });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to connect to server' };
        }
    },

    /**
     * Login User
     */
    login: async (email, password) => {
        try {
            const response = await fetch(API_BASE + 'auth.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
                credentials: 'include'
            });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to connect to server' };
        }
    },

    /**
     * Check Auth Status
     */
    checkStatus: async () => {
        try {
            const response = await fetch(API_BASE + 'auth.php', { credentials: 'include' });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to check status' };
        }
    },

    /**
     * Logout User
     */
    logout: async () => {
        try {
            const response = await fetch(API_BASE + 'auth.php', {
                method: 'DELETE',
                credentials: 'include'
            });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to logout' };
        }
    },

    /**
     * Update Profile
     */
    updateProfile: async (data) => {
        try {
            const response = await fetch(API_BASE + 'profile.php', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
                credentials: 'include'
            });
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return { status: 'error', message: 'Failed to update profile' };
        }
    }
};

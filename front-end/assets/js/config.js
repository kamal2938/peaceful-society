/**
 * Global Configuration for Peaceful Society Frontend
 */

// If you are using Vite, this will proxy to your PHP server.
// If you are running directly from Apache, this will be the relative path.
export const API_BASE_URL = window.location.port === '5173' 
    ? '/back-end/api/' 
    : '../back-end/api/';

// Use this if the proxy fails (uncomment and set your actual local PHP URL)
// export const API_BASE_URL = 'http://localhost/peaceful-soceity02/back-end/api/';

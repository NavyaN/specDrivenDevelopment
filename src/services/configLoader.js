/**
 * Configuration loader for invitation and event data
 * Fetches and caches configuration from backend
 */

let cachedConfig = null;
const CACHE_DURATION = 3600000; // 1 hour in milliseconds

export const loadConfig = async () => {
  // Return cached config if still valid
  if (cachedConfig && Date.now() - cachedConfig.loadedAt < CACHE_DURATION) {
    return cachedConfig.data;
  }

  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/config`);
    if (!response.ok) {
      throw new Error(`Failed to load config: ${response.statusText}`);
    }

    const config = await response.json();
    cachedConfig = {
      data: config,
      loadedAt: Date.now(),
    };

    return config;
  } catch (error) {
    console.error('Failed to load configuration:', error);

    // Return cached config even if expired in case of error
    if (cachedConfig) {
      return cachedConfig.data;
    }

    // Fallback default config
    return getDefaultConfig();
  }
};

export const getDefaultConfig = () => ({
  invitation: {
    coupleNames: 'Your Names Here',
    invitationTitle: 'Together at Last...',
    theme: 'modern',
    colors: {
      primary: '#F5D7D3', // Pastel blush
      secondary: '#D4E4D4', // Sage green
      accent: '#E6D9F0', // Lavender
    },
    backgroundImage: 'https://via.placeholder.com/1200x600?text=Wedding',
    rsvpDeadline: null,
  },
  events: [],
});

export const clearCache = () => {
  cachedConfig = null;
};

export default {
  loadConfig,
  getDefaultConfig,
  clearCache,
};

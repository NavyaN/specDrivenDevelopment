/**
 * Client-side storage utilities for RSVP drafts and preferences
 * Uses localStorage to persist data across sessions
 */

const DRAFT_KEY_PREFIX = 'rsvp_draft_';
const SETTINGS_KEY = 'invitation_settings';

// RSVP Draft Management
export const saveDraft = (guestCode, rsvpData) => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${guestCode}`;
    localStorage.setItem(key, JSON.stringify({
      ...rsvpData,
      savedAt: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Failed to save RSVP draft:', error);
  }
};

export const getDraft = (guestCode) => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${guestCode}`;
    const draft = localStorage.getItem(key);
    return draft ? JSON.parse(draft) : null;
  } catch (error) {
    console.error('Failed to retrieve RSVP draft:', error);
    return null;
  }
};

export const clearDraft = (guestCode) => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${guestCode}`;
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Failed to clear RSVP draft:', error);
  }
};

export const clearAllDrafts = () => {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(DRAFT_KEY_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
    console.log('All RSVP drafts cleared');
  } catch (error) {
    console.error('Failed to clear all RSVP drafts:', error);
  }
};

// Settings Management
export const saveSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
};

export const getSettings = () => {
  try {
    const settings = localStorage.getItem(SETTINGS_KEY);
    return settings ? JSON.parse(settings) : {};
  } catch (error) {
    console.error('Failed to retrieve settings:', error);
    return {};
  }
};

// Offline Sync Status
export const setOfflineSyncStatus = (guestCode, status) => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${guestCode}_sync`;
    localStorage.setItem(key, status); // 'pending', 'syncing', 'confirmed'
  } catch (error) {
    console.error('Failed to set sync status:', error);
  }
};

export const getOfflineSyncStatus = (guestCode) => {
  try {
    const key = `${DRAFT_KEY_PREFIX}${guestCode}_sync`;
    return localStorage.getItem(key) || null;
  } catch (error) {
    console.error('Failed to get sync status:', error);
    return null;
  }
};

export default {
  saveDraft,
  getDraft,
  clearDraft,
  saveSettings,
  getSettings,
  setOfflineSyncStatus,
  getOfflineSyncStatus,
};

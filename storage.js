// Chrome Storage API wrapper for managing timezone preferences
// Uses chrome.storage.sync for cross-device synchronization

const STORAGE_KEY = 'selectedTimezones';
const STORAGE_VERSION_KEY = 'storageVersion';
const CURRENT_VERSION = 1;

/**
 * Save timezones to Chrome storage
 * @param {Array<string>} timezones - Array of IANA timezone IDs
 * @returns {Promise<void>}
 */
async function saveTimezones(timezones) {
  try {
    await chrome.storage.sync.set({
      [STORAGE_KEY]: timezones,
      [STORAGE_VERSION_KEY]: CURRENT_VERSION
    });
  } catch (error) {
    // Fallback to local storage if sync fails
    console.warn('Failed to save to sync storage, using local:', error);
    await chrome.storage.local.set({
      [STORAGE_KEY]: timezones,
      [STORAGE_VERSION_KEY]: CURRENT_VERSION
    });
  }
}

/**
 * Load timezones from Chrome storage
 * @returns {Promise<Array<string>>} - Array of timezone IDs
 */
async function loadTimezones() {
  try {
    // Try sync storage first
    let result = await chrome.storage.sync.get([STORAGE_KEY, STORAGE_VERSION_KEY]);

    // Fallback to local storage if sync is empty
    if (!result[STORAGE_KEY]) {
      result = await chrome.storage.local.get([STORAGE_KEY, STORAGE_VERSION_KEY]);
    }

    // Return saved timezones or defaults
    if (result[STORAGE_KEY] && Array.isArray(result[STORAGE_KEY])) {
      return result[STORAGE_KEY];
    }

    // First time: return default timezones
    return getDefaultTimezones();
  } catch (error) {
    console.error('Failed to load timezones:', error);
    return getDefaultTimezones();
  }
}

/**
 * Add a timezone to the saved list
 * @param {string} timezoneId - IANA timezone identifier
 * @returns {Promise<Array<string>>} - Updated timezone array
 */
async function addTimezone(timezoneId) {
  const timezones = await loadTimezones();

  // Prevent duplicates
  if (timezones.includes(timezoneId)) {
    return timezones;
  }

  timezones.push(timezoneId);
  await saveTimezones(timezones);
  return timezones;
}

/**
 * Remove a timezone from the saved list
 * @param {string} timezoneId - IANA timezone identifier to remove
 * @returns {Promise<Array<string>>} - Updated timezone array
 */
async function removeTimezone(timezoneId) {
  const timezones = await loadTimezones();
  const filtered = timezones.filter(tz => tz !== timezoneId);

  await saveTimezones(filtered);
  return filtered;
}

/**
 * Get default timezones for first-time users
 * Returns user's local timezone and UTC
 * @returns {Array<string>} - Array of default timezone IDs
 */
function getDefaultTimezones() {
  const defaults = [];

  // Add user's local timezone
  try {
    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (localTz) {
      defaults.push(localTz);
    }
  } catch (error) {
    console.warn('Could not detect local timezone:', error);
  }

  // Always add UTC as fallback
  if (!defaults.includes('UTC')) {
    defaults.push('UTC');
  }

  // If we only have UTC, add some popular timezones for better UX
  if (defaults.length === 1) {
    defaults.push('America/New_York');
    defaults.push('Europe/London');
    defaults.push('Asia/Tokyo');
  }

  return defaults;
}

/**
 * Clear all saved timezones (for testing/reset)
 * @returns {Promise<void>}
 */
async function clearAllTimezones() {
  try {
    await chrome.storage.sync.remove([STORAGE_KEY, STORAGE_VERSION_KEY]);
    await chrome.storage.local.remove([STORAGE_KEY, STORAGE_VERSION_KEY]);
  } catch (error) {
    console.error('Failed to clear timezones:', error);
  }
}

/**
 * Check if storage quota is available
 * @returns {Promise<Object>} - Object with bytesInUse and quota info
 */
async function getStorageInfo() {
  try {
    const syncInfo = await chrome.storage.sync.getBytesInUse([STORAGE_KEY]);
    return {
      bytesInUse: syncInfo,
      quota: chrome.storage.sync.QUOTA_BYTES || 102400, // 100KB default
      available: true
    };
  } catch (error) {
    console.error('Failed to get storage info:', error);
    return {
      bytesInUse: 0,
      quota: 0,
      available: false
    };
  }
}

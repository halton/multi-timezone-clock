// Multi-Timezone Clock - Main Application Logic

// Global state
let currentTimezones = [];
let updateInterval = null;
let searchDebounceTimer = null;
let selectedAutocompleteIndex = -1;

// DOM Elements
const searchInput = document.getElementById('timezone-search');
const autocompleteDropdown = document.getElementById('autocomplete-dropdown');
const clocksContainer = document.getElementById('clocks-container');
const emptyState = document.getElementById('empty-state');

/**
 * Initialize the application
 */
async function init() {
  try {
    // Load saved timezones
    currentTimezones = await loadTimezones();

    // Render clocks
    renderClocks();

    // Start update interval
    startClockUpdates();

    // Initialize event listeners
    initializeEventListeners();

    // Focus search input for better UX
    searchInput.focus();
  } catch (error) {
    console.error('Initialization error:', error);
    showError('Failed to load timezones. Please try refreshing.');
  }
}

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
  // Search input handlers
  searchInput.addEventListener('input', handleSearchInput);
  searchInput.addEventListener('keydown', handleSearchKeyboard);
  searchInput.addEventListener('blur', () => {
    // Delay hiding dropdown to allow click events to fire
    setTimeout(() => hideAutocomplete(), 200);
  });

  // Clock container event delegation for remove buttons
  clocksContainer.addEventListener('click', handleClockCardClick);

  // Close autocomplete on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      hideAutocomplete();
    }
  });
}

/**
 * Handle search input changes with debouncing
 */
function handleSearchInput(e) {
  const query = e.target.value.trim();

  // Clear previous debounce timer
  if (searchDebounceTimer) {
    clearTimeout(searchDebounceTimer);
  }

  // Debounce search (300ms)
  searchDebounceTimer = setTimeout(() => {
    if (query.length > 0) {
      showAutocompleteResults(query);
    } else {
      hideAutocomplete();
    }
  }, 300);
}

/**
 * Handle keyboard navigation in search/autocomplete
 */
function handleSearchKeyboard(e) {
  const items = autocompleteDropdown.querySelectorAll('.autocomplete-item');

  if (items.length === 0) return;

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      selectedAutocompleteIndex = Math.min(selectedAutocompleteIndex + 1, items.length - 1);
      updateAutocompleteSelection(items);
      break;

    case 'ArrowUp':
      e.preventDefault();
      selectedAutocompleteIndex = Math.max(selectedAutocompleteIndex - 1, 0);
      updateAutocompleteSelection(items);
      break;

    case 'Enter':
      e.preventDefault();
      if (selectedAutocompleteIndex >= 0 && items[selectedAutocompleteIndex]) {
        const timezoneId = items[selectedAutocompleteIndex].dataset.timezone;
        handleTimezoneSelection(timezoneId);
      }
      break;

    case 'Escape':
      e.preventDefault();
      hideAutocomplete();
      searchInput.blur();
      break;
  }
}

/**
 * Update autocomplete selection styling
 */
function updateAutocompleteSelection(items) {
  items.forEach((item, index) => {
    if (index === selectedAutocompleteIndex) {
      item.classList.add('selected');
      item.scrollIntoView({ block: 'nearest' });
    } else {
      item.classList.remove('selected');
    }
  });
}

/**
 * Show autocomplete results
 */
function showAutocompleteResults(query) {
  const results = searchTimezones(query);

  if (results.length === 0) {
    hideAutocomplete();
    return;
  }

  // Filter out already added timezones
  const filteredResults = results.filter(tz => !currentTimezones.includes(tz.id));

  if (filteredResults.length === 0) {
    hideAutocomplete();
    return;
  }

  // Render autocomplete items (limit to 10)
  const html = filteredResults.slice(0, 10).map((tz, index) => `
    <div class="autocomplete-item ${index === 0 ? 'selected' : ''}"
         data-timezone="${tz.id}"
         role="option"
         tabindex="-1">
      <div class="autocomplete-item-label">${tz.label}</div>
      <div class="autocomplete-item-region">${tz.region} - ${tz.id}</div>
    </div>
  `).join('');

  autocompleteDropdown.innerHTML = html;
  autocompleteDropdown.classList.remove('hidden');
  selectedAutocompleteIndex = 0;

  // Add click handlers to autocomplete items
  const items = autocompleteDropdown.querySelectorAll('.autocomplete-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const timezoneId = item.dataset.timezone;
      handleTimezoneSelection(timezoneId);
    });
  });
}

/**
 * Hide autocomplete dropdown
 */
function hideAutocomplete() {
  autocompleteDropdown.classList.add('hidden');
  autocompleteDropdown.innerHTML = '';
  selectedAutocompleteIndex = -1;
}

/**
 * Handle timezone selection from autocomplete
 */
async function handleTimezoneSelection(timezoneId) {
  try {
    // Prevent duplicates
    if (currentTimezones.includes(timezoneId)) {
      hideAutocomplete();
      searchInput.value = '';
      return;
    }

    // Add to list
    currentTimezones = await addTimezone(timezoneId);

    // Re-render clocks
    renderClocks();

    // Clear search and hide autocomplete
    searchInput.value = '';
    hideAutocomplete();

    // Refocus search for better UX
    searchInput.focus();
  } catch (error) {
    console.error('Error adding timezone:', error);
    showError('Failed to add timezone. Please try again.');
  }
}

/**
 * Handle clicks on clock cards (event delegation)
 */
async function handleClockCardClick(e) {
  const removeBtn = e.target.closest('.remove-btn');
  if (!removeBtn) return;

  const card = removeBtn.closest('.clock-card');
  const timezoneId = card.dataset.timezone;

  try {
    // Add removing animation
    card.classList.add('removing');

    // Wait for animation to complete
    await new Promise(resolve => setTimeout(resolve, 200));

    // Remove from storage
    currentTimezones = await removeTimezone(timezoneId);

    // Re-render clocks
    renderClocks();
  } catch (error) {
    console.error('Error removing timezone:', error);
    showError('Failed to remove timezone. Please try again.');
    card.classList.remove('removing');
  }
}

/**
 * Render all clock cards
 */
function renderClocks() {
  // Show/hide empty state
  if (currentTimezones.length === 0) {
    clocksContainer.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  // Create document fragment for efficient DOM manipulation
  const fragment = document.createDocumentFragment();

  currentTimezones.forEach(timezoneId => {
    const card = createClockCard(timezoneId);
    fragment.appendChild(card);
  });

  // Clear and append
  clocksContainer.innerHTML = '';
  clocksContainer.appendChild(fragment);

  // Update times immediately
  updateAllClocks();
}

/**
 * Create a clock card element
 */
function createClockCard(timezoneId) {
  const card = document.createElement('div');
  card.className = 'clock-card';
  card.dataset.timezone = timezoneId;

  const timeInfo = getCurrentTimeInZone(timezoneId);
  const label = getTimezoneLabel(timezoneId);

  card.innerHTML = `
    <button class="remove-btn" title="Remove ${label}" aria-label="Remove ${label}">×</button>
    <div class="timezone-label">${label}</div>
    <div class="time">${timeInfo.time}</div>
    <div class="date">${timeInfo.date}</div>
  `;

  return card;
}

/**
 * Start the clock update interval
 */
function startClockUpdates() {
  // Clear existing interval if any
  if (updateInterval) {
    clearInterval(updateInterval);
  }

  // Update every second
  updateInterval = setInterval(() => {
    updateAllClocks();
  }, 1000);
}

/**
 * Update all visible clocks
 */
function updateAllClocks() {
  const cards = clocksContainer.querySelectorAll('.clock-card');

  cards.forEach(card => {
    const timezoneId = card.dataset.timezone;
    const timeInfo = getCurrentTimeInZone(timezoneId);

    const timeElement = card.querySelector('.time');
    const dateElement = card.querySelector('.date');

    if (timeElement && timeElement.textContent !== timeInfo.time) {
      timeElement.textContent = timeInfo.time;
    }

    if (dateElement && dateElement.textContent !== timeInfo.date) {
      dateElement.textContent = timeInfo.date;
    }
  });
}

/**
 * Show error message to user
 */
function showError(message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;

  document.body.insertBefore(errorDiv, document.body.firstChild);

  // Auto-remove after 3 seconds
  setTimeout(() => {
    errorDiv.remove();
  }, 3000);
}

/**
 * Cleanup when popup closes
 */
window.addEventListener('unload', () => {
  if (updateInterval) {
    clearInterval(updateInterval);
  }
  if (searchDebounceTimer) {
    clearTimeout(searchDebounceTimer);
  }
});

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);

// IANA Timezone Database with comprehensive timezone list
// Organized by regions for better UX

const TIMEZONES = [
  // Americas
  { id: 'America/New_York', label: 'New York', region: 'Americas' },
  { id: 'America/Chicago', label: 'Chicago', region: 'Americas' },
  { id: 'America/Denver', label: 'Denver', region: 'Americas' },
  { id: 'America/Los_Angeles', label: 'Los Angeles', region: 'Americas' },
  { id: 'America/Anchorage', label: 'Anchorage', region: 'Americas' },
  { id: 'America/Phoenix', label: 'Phoenix', region: 'Americas' },
  { id: 'America/Toronto', label: 'Toronto', region: 'Americas' },
  { id: 'America/Vancouver', label: 'Vancouver', region: 'Americas' },
  { id: 'America/Mexico_City', label: 'Mexico City', region: 'Americas' },
  { id: 'America/Sao_Paulo', label: 'São Paulo', region: 'Americas' },
  { id: 'America/Buenos_Aires', label: 'Buenos Aires', region: 'Americas' },
  { id: 'America/Lima', label: 'Lima', region: 'Americas' },
  { id: 'America/Bogota', label: 'Bogotá', region: 'Americas' },
  { id: 'America/Caracas', label: 'Caracas', region: 'Americas' },
  { id: 'America/Santiago', label: 'Santiago', region: 'Americas' },
  { id: 'America/Havana', label: 'Havana', region: 'Americas' },
  { id: 'America/Panama', label: 'Panama', region: 'Americas' },
  { id: 'America/Regina', label: 'Regina', region: 'Americas' },
  { id: 'America/Halifax', label: 'Halifax', region: 'Americas' },
  { id: 'America/Winnipeg', label: 'Winnipeg', region: 'Americas' },
  { id: 'America/Edmonton', label: 'Edmonton', region: 'Americas' },
  { id: 'America/St_Johns', label: 'St. Johns', region: 'Americas' },
  { id: 'America/Monterrey', label: 'Monterrey', region: 'Americas' },
  { id: 'America/Guatemala', label: 'Guatemala', region: 'Americas' },
  { id: 'America/El_Salvador', label: 'El Salvador', region: 'Americas' },
  { id: 'America/Costa_Rica', label: 'Costa Rica', region: 'Americas' },
  { id: 'America/Managua', label: 'Managua', region: 'Americas' },
  { id: 'America/Tegucigalpa', label: 'Tegucigalpa', region: 'Americas' },
  { id: 'America/Belize', label: 'Belize', region: 'Americas' },
  { id: 'America/Jamaica', label: 'Jamaica', region: 'Americas' },
  { id: 'America/La_Paz', label: 'La Paz', region: 'Americas' },
  { id: 'America/Asuncion', label: 'Asunción', region: 'Americas' },
  { id: 'America/Montevideo', label: 'Montevideo', region: 'Americas' },
  { id: 'America/Guayaquil', label: 'Guayaquil', region: 'Americas' },
  { id: 'America/Porto_Velho', label: 'Porto Velho', region: 'Americas' },
  { id: 'America/Rio_Branco', label: 'Rio Branco', region: 'Americas' },
  { id: 'America/Manaus', label: 'Manaus', region: 'Americas' },
  { id: 'America/Recife', label: 'Recife', region: 'Americas' },
  { id: 'America/Fortaleza', label: 'Fortaleza', region: 'Americas' },
  { id: 'America/Bahia', label: 'Bahia', region: 'Americas' },

  // Europe
  { id: 'Europe/London', label: 'London', region: 'Europe' },
  { id: 'Europe/Paris', label: 'Paris', region: 'Europe' },
  { id: 'Europe/Berlin', label: 'Berlin', region: 'Europe' },
  { id: 'Europe/Madrid', label: 'Madrid', region: 'Europe' },
  { id: 'Europe/Rome', label: 'Rome', region: 'Europe' },
  { id: 'Europe/Amsterdam', label: 'Amsterdam', region: 'Europe' },
  { id: 'Europe/Brussels', label: 'Brussels', region: 'Europe' },
  { id: 'Europe/Vienna', label: 'Vienna', region: 'Europe' },
  { id: 'Europe/Warsaw', label: 'Warsaw', region: 'Europe' },
  { id: 'Europe/Prague', label: 'Prague', region: 'Europe' },
  { id: 'Europe/Budapest', label: 'Budapest', region: 'Europe' },
  { id: 'Europe/Athens', label: 'Athens', region: 'Europe' },
  { id: 'Europe/Stockholm', label: 'Stockholm', region: 'Europe' },
  { id: 'Europe/Copenhagen', label: 'Copenhagen', region: 'Europe' },
  { id: 'Europe/Oslo', label: 'Oslo', region: 'Europe' },
  { id: 'Europe/Helsinki', label: 'Helsinki', region: 'Europe' },
  { id: 'Europe/Dublin', label: 'Dublin', region: 'Europe' },
  { id: 'Europe/Lisbon', label: 'Lisbon', region: 'Europe' },
  { id: 'Europe/Zurich', label: 'Zurich', region: 'Europe' },
  { id: 'Europe/Moscow', label: 'Moscow', region: 'Europe' },
  { id: 'Europe/Istanbul', label: 'Istanbul', region: 'Europe' },
  { id: 'Europe/Kiev', label: 'Kyiv', region: 'Europe' },
  { id: 'Europe/Bucharest', label: 'Bucharest', region: 'Europe' },
  { id: 'Europe/Sofia', label: 'Sofia', region: 'Europe' },
  { id: 'Europe/Belgrade', label: 'Belgrade', region: 'Europe' },
  { id: 'Europe/Zagreb', label: 'Zagreb', region: 'Europe' },
  { id: 'Europe/Ljubljana', label: 'Ljubljana', region: 'Europe' },
  { id: 'Europe/Sarajevo', label: 'Sarajevo', region: 'Europe' },
  { id: 'Europe/Skopje', label: 'Skopje', region: 'Europe' },
  { id: 'Europe/Podgorica', label: 'Podgorica', region: 'Europe' },
  { id: 'Europe/Tallinn', label: 'Tallinn', region: 'Europe' },
  { id: 'Europe/Riga', label: 'Riga', region: 'Europe' },
  { id: 'Europe/Vilnius', label: 'Vilnius', region: 'Europe' },
  { id: 'Europe/Minsk', label: 'Minsk', region: 'Europe' },
  { id: 'Europe/Chisinau', label: 'Chisinau', region: 'Europe' },
  { id: 'Europe/Luxembourg', label: 'Luxembourg', region: 'Europe' },
  { id: 'Europe/Monaco', label: 'Monaco', region: 'Europe' },
  { id: 'Europe/Andorra', label: 'Andorra', region: 'Europe' },
  { id: 'Europe/Malta', label: 'Malta', region: 'Europe' },
  { id: 'Europe/Gibraltar', label: 'Gibraltar', region: 'Europe' },

  // Asia
  { id: 'Asia/Tokyo', label: 'Tokyo', region: 'Asia' },
  { id: 'Asia/Shanghai', label: 'Shanghai', region: 'Asia' },
  { id: 'Asia/Hong_Kong', label: 'Hong Kong', region: 'Asia' },
  { id: 'Asia/Singapore', label: 'Singapore', region: 'Asia' },
  { id: 'Asia/Seoul', label: 'Seoul', region: 'Asia' },
  { id: 'Asia/Bangkok', label: 'Bangkok', region: 'Asia' },
  { id: 'Asia/Dubai', label: 'Dubai', region: 'Asia' },
  { id: 'Asia/Kolkata', label: 'Kolkata', region: 'Asia' },
  { id: 'Asia/Karachi', label: 'Karachi', region: 'Asia' },
  { id: 'Asia/Jakarta', label: 'Jakarta', region: 'Asia' },
  { id: 'Asia/Manila', label: 'Manila', region: 'Asia' },
  { id: 'Asia/Kuala_Lumpur', label: 'Kuala Lumpur', region: 'Asia' },
  { id: 'Asia/Taipei', label: 'Taipei', region: 'Asia' },
  { id: 'Asia/Tel_Aviv', label: 'Tel Aviv', region: 'Asia' },
  { id: 'Asia/Jerusalem', label: 'Jerusalem', region: 'Asia' },
  { id: 'Asia/Riyadh', label: 'Riyadh', region: 'Asia' },
  { id: 'Asia/Kuwait', label: 'Kuwait', region: 'Asia' },
  { id: 'Asia/Bahrain', label: 'Bahrain', region: 'Asia' },
  { id: 'Asia/Qatar', label: 'Qatar', region: 'Asia' },
  { id: 'Asia/Muscat', label: 'Muscat', region: 'Asia' },
  { id: 'Asia/Tbilisi', label: 'Tbilisi', region: 'Asia' },
  { id: 'Asia/Yerevan', label: 'Yerevan', region: 'Asia' },
  { id: 'Asia/Baku', label: 'Baku', region: 'Asia' },
  { id: 'Asia/Tehran', label: 'Tehran', region: 'Asia' },
  { id: 'Asia/Kabul', label: 'Kabul', region: 'Asia' },
  { id: 'Asia/Tashkent', label: 'Tashkent', region: 'Asia' },
  { id: 'Asia/Almaty', label: 'Almaty', region: 'Asia' },
  { id: 'Asia/Dhaka', label: 'Dhaka', region: 'Asia' },
  { id: 'Asia/Colombo', label: 'Colombo', region: 'Asia' },
  { id: 'Asia/Kathmandu', label: 'Kathmandu', region: 'Asia' },
  { id: 'Asia/Yangon', label: 'Yangon', region: 'Asia' },
  { id: 'Asia/Ho_Chi_Minh', label: 'Ho Chi Minh', region: 'Asia' },
  { id: 'Asia/Phnom_Penh', label: 'Phnom Penh', region: 'Asia' },
  { id: 'Asia/Vientiane', label: 'Vientiane', region: 'Asia' },
  { id: 'Asia/Baghdad', label: 'Baghdad', region: 'Asia' },
  { id: 'Asia/Damascus', label: 'Damascus', region: 'Asia' },
  { id: 'Asia/Beirut', label: 'Beirut', region: 'Asia' },
  { id: 'Asia/Amman', label: 'Amman', region: 'Asia' },
  { id: 'Asia/Nicosia', label: 'Nicosia', region: 'Asia' },
  { id: 'Asia/Ulaanbaatar', label: 'Ulaanbaatar', region: 'Asia' },
  { id: 'Asia/Urumqi', label: 'Ürümqi', region: 'Asia' },
  { id: 'Asia/Chongqing', label: 'Chongqing', region: 'Asia' },
  { id: 'Asia/Macau', label: 'Macau', region: 'Asia' },
  { id: 'Asia/Brunei', label: 'Brunei', region: 'Asia' },
  { id: 'Asia/Makassar', label: 'Makassar', region: 'Asia' },
  { id: 'Asia/Jayapura', label: 'Jayapura', region: 'Asia' },
  { id: 'Asia/Dili', label: 'Dili', region: 'Asia' },

  // Africa
  { id: 'Africa/Cairo', label: 'Cairo', region: 'Africa' },
  { id: 'Africa/Johannesburg', label: 'Johannesburg', region: 'Africa' },
  { id: 'Africa/Lagos', label: 'Lagos', region: 'Africa' },
  { id: 'Africa/Nairobi', label: 'Nairobi', region: 'Africa' },
  { id: 'Africa/Casablanca', label: 'Casablanca', region: 'Africa' },
  { id: 'Africa/Algiers', label: 'Algiers', region: 'Africa' },
  { id: 'Africa/Tunis', label: 'Tunis', region: 'Africa' },
  { id: 'Africa/Tripoli', label: 'Tripoli', region: 'Africa' },
  { id: 'Africa/Khartoum', label: 'Khartoum', region: 'Africa' },
  { id: 'Africa/Addis_Ababa', label: 'Addis Ababa', region: 'Africa' },
  { id: 'Africa/Dar_es_Salaam', label: 'Dar es Salaam', region: 'Africa' },
  { id: 'Africa/Kampala', label: 'Kampala', region: 'Africa' },
  { id: 'Africa/Harare', label: 'Harare', region: 'Africa' },
  { id: 'Africa/Lusaka', label: 'Lusaka', region: 'Africa' },
  { id: 'Africa/Maputo', label: 'Maputo', region: 'Africa' },
  { id: 'Africa/Windhoek', label: 'Windhoek', region: 'Africa' },
  { id: 'Africa/Kinshasa', label: 'Kinshasa', region: 'Africa' },
  { id: 'Africa/Luanda', label: 'Luanda', region: 'Africa' },
  { id: 'Africa/Accra', label: 'Accra', region: 'Africa' },
  { id: 'Africa/Dakar', label: 'Dakar', region: 'Africa' },
  { id: 'Africa/Abidjan', label: 'Abidjan', region: 'Africa' },
  { id: 'Africa/Bamako', label: 'Bamako', region: 'Africa' },
  { id: 'Africa/Conakry', label: 'Conakry', region: 'Africa' },
  { id: 'Africa/Douala', label: 'Douala', region: 'Africa' },
  { id: 'Africa/Libreville', label: 'Libreville', region: 'Africa' },
  { id: 'Africa/Malabo', label: 'Malabo', region: 'Africa' },
  { id: 'Africa/Niamey', label: 'Niamey', region: 'Africa' },
  { id: 'Africa/Ndjamena', label: 'Ndjamena', region: 'Africa' },
  { id: 'Africa/Bangui', label: 'Bangui', region: 'Africa' },
  { id: 'Africa/Kigali', label: 'Kigali', region: 'Africa' },
  { id: 'Africa/Bujumbura', label: 'Bujumbura', region: 'Africa' },
  { id: 'Africa/Mogadishu', label: 'Mogadishu', region: 'Africa' },
  { id: 'Africa/Djibouti', label: 'Djibouti', region: 'Africa' },
  { id: 'Africa/Asmara', label: 'Asmara', region: 'Africa' },

  // Pacific
  { id: 'Pacific/Auckland', label: 'Auckland', region: 'Pacific' },
  { id: 'Pacific/Sydney', label: 'Sydney', region: 'Pacific' },
  { id: 'Pacific/Melbourne', label: 'Melbourne', region: 'Pacific' },
  { id: 'Pacific/Brisbane', label: 'Brisbane', region: 'Pacific' },
  { id: 'Pacific/Perth', label: 'Perth', region: 'Pacific' },
  { id: 'Pacific/Adelaide', label: 'Adelaide', region: 'Pacific' },
  { id: 'Pacific/Honolulu', label: 'Honolulu', region: 'Pacific' },
  { id: 'Pacific/Fiji', label: 'Fiji', region: 'Pacific' },
  { id: 'Pacific/Guam', label: 'Guam', region: 'Pacific' },
  { id: 'Pacific/Port_Moresby', label: 'Port Moresby', region: 'Pacific' },
  { id: 'Pacific/Noumea', label: 'Nouméa', region: 'Pacific' },
  { id: 'Pacific/Tahiti', label: 'Tahiti', region: 'Pacific' },
  { id: 'Pacific/Pago_Pago', label: 'Pago Pago', region: 'Pacific' },
  { id: 'Pacific/Tongatapu', label: 'Tongatapu', region: 'Pacific' },
  { id: 'Pacific/Apia', label: 'Apia', region: 'Pacific' },
  { id: 'Pacific/Tarawa', label: 'Tarawa', region: 'Pacific' },
  { id: 'Pacific/Majuro', label: 'Majuro', region: 'Pacific' },
  { id: 'Pacific/Kwajalein', label: 'Kwajalein', region: 'Pacific' },
  { id: 'Pacific/Chuuk', label: 'Chuuk', region: 'Pacific' },
  { id: 'Pacific/Pohnpei', label: 'Pohnpei', region: 'Pacific' },
  { id: 'Pacific/Kosrae', label: 'Kosrae', region: 'Pacific' },
  { id: 'Pacific/Efate', label: 'Efate', region: 'Pacific' },
  { id: 'Pacific/Guadalcanal', label: 'Guadalcanal', region: 'Pacific' },
  { id: 'Pacific/Palau', label: 'Palau', region: 'Pacific' },
  { id: 'Pacific/Funafuti', label: 'Funafuti', region: 'Pacific' },
  { id: 'Pacific/Wake', label: 'Wake', region: 'Pacific' },
  { id: 'Pacific/Wallis', label: 'Wallis', region: 'Pacific' },
  { id: 'Pacific/Easter', label: 'Easter Island', region: 'Pacific' },
  { id: 'Pacific/Galapagos', label: 'Galápagos', region: 'Pacific' },
  { id: 'Pacific/Gambier', label: 'Gambier', region: 'Pacific' },
  { id: 'Pacific/Marquesas', label: 'Marquesas', region: 'Pacific' },
  { id: 'Pacific/Pitcairn', label: 'Pitcairn', region: 'Pacific' },
  { id: 'Pacific/Norfolk', label: 'Norfolk', region: 'Pacific' },
  { id: 'Pacific/Rarotonga', label: 'Rarotonga', region: 'Pacific' },
  { id: 'Pacific/Niue', label: 'Niue', region: 'Pacific' },
  { id: 'Pacific/Chatham', label: 'Chatham', region: 'Pacific' },

  // Atlantic
  { id: 'Atlantic/Reykjavik', label: 'Reykjavik', region: 'Atlantic' },
  { id: 'Atlantic/Azores', label: 'Azores', region: 'Atlantic' },
  { id: 'Atlantic/Cape_Verde', label: 'Cape Verde', region: 'Atlantic' },
  { id: 'Atlantic/Bermuda', label: 'Bermuda', region: 'Atlantic' },
  { id: 'Atlantic/Canary', label: 'Canary Islands', region: 'Atlantic' },
  { id: 'Atlantic/Faroe', label: 'Faroe Islands', region: 'Atlantic' },
  { id: 'Atlantic/Madeira', label: 'Madeira', region: 'Atlantic' },
  { id: 'Atlantic/Stanley', label: 'Stanley', region: 'Atlantic' },
  { id: 'Atlantic/South_Georgia', label: 'South Georgia', region: 'Atlantic' },

  // Indian
  { id: 'Indian/Maldives', label: 'Maldives', region: 'Indian' },
  { id: 'Indian/Mauritius', label: 'Mauritius', region: 'Indian' },
  { id: 'Indian/Reunion', label: 'Réunion', region: 'Indian' },
  { id: 'Indian/Seychelles', label: 'Seychelles', region: 'Indian' },
  { id: 'Indian/Mahe', label: 'Mahé', region: 'Indian' },
  { id: 'Indian/Christmas', label: 'Christmas Island', region: 'Indian' },
  { id: 'Indian/Cocos', label: 'Cocos Islands', region: 'Indian' },

  // Special/UTC
  { id: 'UTC', label: 'UTC', region: 'UTC' },
  { id: 'Etc/GMT', label: 'GMT', region: 'UTC' }
];

/**
 * Search timezones by query string
 * Performs case-insensitive fuzzy matching on timezone labels and IDs
 * @param {string} query - Search query
 * @returns {Array} - Array of matching timezone objects
 */
function searchTimezones(query) {
  if (!query || query.trim() === '') {
    return [];
  }

  const lowerQuery = query.toLowerCase().trim();

  return TIMEZONES.filter(tz => {
    const labelMatch = tz.label.toLowerCase().includes(lowerQuery);
    const idMatch = tz.id.toLowerCase().includes(lowerQuery);
    const regionMatch = tz.region.toLowerCase().includes(lowerQuery);

    return labelMatch || idMatch || regionMatch;
  }).slice(0, 20); // Limit to 20 results
}

/**
 * Get human-readable label for a timezone
 * @param {string} timezoneId - IANA timezone identifier
 * @returns {string} - Human-readable label with abbreviation
 */
function getTimezoneLabel(timezoneId) {
  const tz = TIMEZONES.find(t => t.id === timezoneId);
  if (!tz) {
    return timezoneId;
  }

  try {
    // Get timezone abbreviation (EST, PST, etc.)
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezoneId,
      timeZoneName: 'short'
    });

    const parts = formatter.formatToParts(now);
    const timeZonePart = parts.find(part => part.type === 'timeZoneName');
    const abbreviation = timeZonePart ? timeZonePart.value : '';

    return abbreviation ? `${tz.label} (${abbreviation})` : tz.label;
  } catch (error) {
    return tz.label;
  }
}

/**
 * Get current time information for a timezone
 * @param {string} timezoneId - IANA timezone identifier
 * @returns {Object} - Object with time, date, and formatted strings
 */
function getCurrentTimeInZone(timezoneId) {
  const now = new Date();

  try {
    // Time formatter (12-hour with AM/PM)
    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezoneId,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });

    // Date formatter (full format)
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezoneId,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const time = timeFormatter.format(now);
    const date = dateFormatter.format(now);

    return {
      time,
      date,
      timestamp: now.getTime()
    };
  } catch (error) {
    console.error(`Error formatting time for timezone ${timezoneId}:`, error);
    return {
      time: '--:--:-- --',
      date: 'Invalid timezone',
      timestamp: now.getTime()
    };
  }
}

/**
 * Get all timezones grouped by region
 * @returns {Object} - Object with regions as keys and timezone arrays as values
 */
function getTimezonesByRegion() {
  const grouped = {};

  TIMEZONES.forEach(tz => {
    if (!grouped[tz.region]) {
      grouped[tz.region] = [];
    }
    grouped[tz.region].push(tz);
  });

  return grouped;
}

/**
 * Get user's local timezone
 * @returns {string} - IANA timezone identifier for user's current timezone
 */
function getUserLocalTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (error) {
    return 'UTC';
  }
}

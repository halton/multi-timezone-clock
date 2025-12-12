# Multi-Timezone Clock Chrome Extension

A Chrome extension that displays multiple timezone clocks simultaneously with search functionality and persistent storage.

## Features

- **Multiple Timezone Clocks**: Display several timezone clocks at once in a clean interface
- **Live Updates**: All clocks update every second with accurate time
- **Search & Autocomplete**: Find and add timezones quickly with intelligent search
- **Persistent Storage**: Your selected timezones are saved across browser sessions
- **Dark Theme**: Modern, eye-friendly dark interface
- **200+ Timezones**: Comprehensive IANA timezone database covering all major cities
- **No Dependencies**: Pure JavaScript with no external libraries

## Installation

### Quick Start (Recommended)

The extension is ready to use! All files including icons are already built in the `dist` folder.

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `dist` folder inside the extension directory
5. The extension icon should appear in your Chrome toolbar

### Alternative: Install from ZIP

1. Extract `multi-timezone-clock.zip`
2. Follow the Quick Start steps above with the extracted folder

### Build from Source

If you modify the source files, rebuild the dist folder:

```bash
# Rebuild dist folder
rm -rf dist
mkdir -p dist
cp manifest.json popup.html popup.css popup.js storage.js timezone-data.js dist/
cp -r icons dist/

# Or rebuild ZIP
zip -r multi-timezone-clock.zip dist/* -x "*.DS_Store"
```

### Creating Custom Icons (Optional)

The extension comes with pre-built icons, but you can customize them:

```bash
# Using ImageMagick (install via: brew install imagemagick)
cd icons
magick icon.svg -resize 16x16 icon16.png
magick icon.svg -resize 32x32 icon32.png
magick icon.svg -resize 48x48 icon48.png
magick icon.svg -resize 128x128 icon128.png
```

## Usage

### Adding Timezones

1. Click the extension icon in your Chrome toolbar
2. Type in the search box to find a timezone (e.g., "New York", "Tokyo", "London")
3. Click on a timezone from the autocomplete suggestions, or:
   - Use arrow keys (↑↓) to navigate
   - Press Enter to select
4. The clock appears instantly and starts updating

### Removing Timezones

- Click the × button in the top-right corner of any clock card
- The clock will be removed with a smooth animation

### Keyboard Navigation

- **Tab**: Navigate through interface elements
- **Type**: Immediately focus search and start typing
- **Arrow Up/Down**: Navigate autocomplete results
- **Enter**: Select highlighted timezone
- **Escape**: Close autocomplete and unfocus search

## Technical Details

### Architecture

The extension follows a modular architecture with clear separation of concerns:

- **manifest.json**: Chrome Extension Manifest V3 configuration
- **timezone-data.js**: IANA timezone database and utility functions
- **storage.js**: Chrome Storage API wrapper for persistence
- **popup.html**: UI structure (semantic HTML)
- **popup.css**: Dark theme styling with CSS variables
- **popup.js**: Application logic and event handling

### Technologies

- **JavaScript Intl API**: For accurate timezone conversion and formatting
- **Chrome Storage API**: Cross-device synchronization via `chrome.storage.sync`
- **Manifest V3**: Latest Chrome extension standard
- **CSS Variables**: For themeable dark mode design
- **Event Delegation**: Efficient DOM event handling

### Performance Features

- **Debounced Search**: 300ms delay reduces unnecessary filtering
- **Efficient Updates**: Only updates changed time values (no full re-renders)
- **DocumentFragment**: Batch DOM insertions for smooth rendering
- **Memory Management**: Proper cleanup of intervals and timers
- **Small Footprint**: < 100KB total extension size

### Storage

- Uses `chrome.storage.sync` (syncs across devices when logged into Chrome)
- Falls back to `chrome.storage.local` if sync fails
- Stores only timezone IDs (minimal storage footprint)
- 100KB quota limit (supports hundreds of timezones)

### Default Timezones

On first launch, the extension automatically adds:
1. Your local timezone (auto-detected)
2. UTC (universal standard)
3. Fallback major cities if local detection fails

## Development

### File Structure

```
test-extension/
├── manifest.json          # Extension configuration
├── popup.html             # UI structure
├── popup.js               # Application logic
├── popup.css              # Styling
├── storage.js             # Storage abstraction
├── timezone-data.js       # Timezone database
├── icons/                 # Extension icons
│   ├── icon.svg          # Source SVG
│   ├── icon16.png        # 16x16 toolbar icon
│   ├── icon32.png        # 32x32 icon
│   ├── icon48.png        # 48x48 icon
│   └── icon128.png       # 128x128 store icon
└── README.md              # Documentation
```

### Making Changes

1. Edit the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the Multi-Timezone Clock extension
4. Test your changes

### Debugging

- Right-click the extension icon → "Inspect popup" to open DevTools
- Check Console for any errors or logs
- Use `chrome.storage` DevTools to view stored data

## Browser Compatibility

- **Chrome**: Version 88+ (Manifest V3 support)
- **Edge**: Version 88+ (Chromium-based)
- **Brave**: Latest version
- **Opera**: Version 74+

Note: Not compatible with Firefox (uses different extension API)

## Privacy

This extension:
- **Does NOT collect any data**
- **Does NOT make network requests**
- **Does NOT track users**
- Only stores your timezone preferences locally in Chrome storage
- All time calculations happen locally using JavaScript

## Permissions

The extension requests only one permission:

- **storage**: To save your selected timezones across sessions

## Customization

### Changing Theme Colors

Edit CSS variables in `popup.css`:

```css
:root {
  --primary-bg: #1e1e1e;    /* Main background */
  --card-bg: #2d2d2d;       /* Clock card background */
  --accent: #4a9eff;        /* Accent color */
  --text-primary: #ffffff;   /* Main text color */
  /* ... more variables */
}
```

### Adding More Timezones

Edit `TIMEZONES` array in `timezone-data.js`:

```javascript
{ id: 'Your/Timezone', label: 'Your City', region: 'Your Region' }
```

## Troubleshooting

### Extension Not Loading

- Ensure all required files exist
- Check for syntax errors in JavaScript files
- Verify manifest.json is valid JSON
- Create PNG icon files or comment out icon references

### Timezones Not Saving

- Check if Chrome storage permission is granted
- Open DevTools → Console for error messages
- Try clearing extension data: Chrome Extensions → Remove → Reinstall

### Incorrect Times

- Verify system time is correct
- Check timezone identifiers match IANA database
- Some timezones may have DST transitions

## License

MIT License - Free to use, modify, and distribute

## Future Enhancements

Potential features for future versions:

- 12/24 hour format toggle
- Custom timezone labels
- Drag-and-drop reordering
- Light/dark theme toggle
- Time difference calculator
- Export/import timezone configurations
- Options page for advanced settings
- Timezone groups/favorites

## Contributing

This is a standalone Chrome extension. Feel free to fork and modify for your own needs.

## Credits

Built with vanilla JavaScript, leveraging modern web APIs:
- JavaScript Intl API for timezone handling
- Chrome Extension Manifest V3
- CSS Grid and Flexbox for layout

---

**Version**: 1.0.0
**Last Updated**: December 2025
**Author**: Created with Claude Code

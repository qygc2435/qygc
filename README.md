# F1 World Championship Website

A responsive and modern Formula 1 (F1) website showcasing driver profiles, championship standings, and race schedules for the 2024 season.

## Features

### 🏎️ Driver Profiles
- Grid layout displaying all F1 drivers
- Card-based design with driver information
- Statistics including wins, podiums, and points
- Driver number and team affiliation
- Responsive design that adapts to all screen sizes

### 🏆 Championship Standings
- **Driver Standings**: Complete rankings of all drivers with points
- **Constructor Standings**: Team points and rankings
- Tabbed interface for easy switching between standings types
- Clean table layout with hover effects
- Real-time standings data

### 📅 Race Schedule
- Complete 2024 F1 race calendar
- Filter functionality to search races by circuit, country, or venue
- Status indicators (Upcoming/Completed)
- Detailed race information including dates and venues
- Card-based layout with circuit information

## Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: Full feature experience with multi-column layouts
- **Tablet**: Optimized grid layouts and spacing
- **Mobile**: Single-column layouts with touch-friendly navigation

### Breakpoints
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## File Structure

```
/
├── index.html       # Main HTML structure
├── styles.css       # Responsive CSS styling
├── script.js        # JavaScript functionality
├── data.js          # F1 data (drivers, standings, schedule)
└── README.md        # Documentation
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox and grid layouts
- **JavaScript (ES6+)**: Dynamic content rendering and interactivity
- **Responsive Design**: Mobile-first approach with media queries

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd f1-website
```

2. Open the website:
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx http-server

# Using VS Code Live Server extension
# Open with Live Server from VS Code
```

3. Navigate to `http://localhost:8000` in your browser

## Features in Detail

### Navigation
- **Sticky Header**: Navigation stays visible while scrolling
- **Smooth Scrolling**: Navigate between sections smoothly
- **Mobile Menu**: Hamburger menu for small screens
- **Quick Links**: Direct navigation to Drivers, Standings, and Schedule

### Driver Profiles
- **Card Design**: Individual driver cards with key stats
- **Team Information**: Driver number and team affiliation
- **Statistics**: Wins, podiums, and championship points
- **Hover Effects**: Interactive card animations

### Standings
- **Tab Navigation**: Switch between driver and constructor standings
- **Ranked Lists**: Position-based ranking system
- **Visual Indicators**: Points highlighted in red (#e10600)
- **Team Names**: Full constructor/team names displayed

### Race Schedule
- **Search Functionality**: Filter races by name, country, or venue
- **Status Badges**: Visual indicators for completed/upcoming races
- **Detailed Info**: Date, venue, and race details
- **Calendar View**: All races in organized cards

## Color Scheme

- **Primary Red**: `#e10600` (F1 Red)
- **Secondary Blue**: `#1e3a5f` (Professional Blue)
- **Text Dark**: `#333333`
- **Light Background**: `#f5f5f5`
- **White**: `#ffffff`

## Data Structure

### Driver Object
```javascript
{
    id: 1,
    number: 1,
    name: 'Max Verstappen',
    team: 'Red Bull Racing',
    emoji: '🏎️',
    wins: 15,
    podiums: 18,
    points: 403
}
```

### Schedule Object
```javascript
{
    round: 1,
    circuit: 'Bahrain Grand Prix',
    country: 'Bahrain',
    venue: 'Sakhir',
    date: '2024-03-02',
    status: 'completed'
}
```

## Browser Compatibility

- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lightweight and fast-loading
- No external dependencies
- Pure vanilla JavaScript
- Optimized CSS with minimal repaints
- Efficient DOM manipulation

## Accessibility

- Semantic HTML5 elements
- Proper heading hierarchy
- Color contrast compliance
- Keyboard navigation support
- Responsive text sizing

## Future Enhancements

- [ ] Real-time data integration with F1 API
- [ ] User authentication and personalization
- [ ] Race results and detailed statistics
- [ ] Driver comparison tools
- [ ] Social media integration
- [ ] Dark mode toggle
- [ ] Internationalization (i18n)
- [ ] Progressive Web App (PWA) features

## License

This project is open source and available under the MIT License.

## Credits

- F1 data sourced from public information
- Icons and emojis for visual enhancement
- Responsive design best practices

## Contact & Support

For issues, suggestions, or contributions, please open an issue or pull request on the repository.

---

**Made with ❤️ for F1 Fans**

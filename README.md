# Interactive Wall Calendar Component

A beautiful, fully-functional React/Next.js calendar component inspired by physical wall calendars. This project demonstrates modern frontend engineering with a focus on UX, responsive design, and component architecture.

## 🎯 Features

### Core Requirements ✅
- **Wall Calendar Aesthetic**: Inspired by physical wall calendars with hero images, clean layout, and visual hierarchy
- **Date Range Selection**: Click to select start date, then end date. Visual states for start, end, and in-between dates
- **Integrated Notes Section**: Add notes for selected date ranges or general reminders
- **Fully Responsive Design**: Seamless experience from mobile to desktop
- **Holiday Markers**: Visual indicators for US holidays with hover tooltips

### Extra Features ✨
- **Dark/Light Theme Toggle**: Switch between light and dark modes
- **Local Storage Persistence**: Your calendar data, notes, and selections are saved automatically in your browser
- **Today Button**: Quick navigation to current date
- **Export Functionality**: Export your calendar and notes
- **Smooth Animations**: Fade-in, slide-up, and hover interactions
- **Accessibility Features**: Semantic HTML, keyboard navigation, ARIA labels
- **Mobile-Optimized Touch Interface**: Large touch targets for mobile devices
- **Month Navigation**: Easy previous/next month controls
- **Reset Option**: Clear all selections and start fresh

## 📱 Responsive Design

### Desktop (1024px+)
- Side-by-side layout with hero image on the left
- Calendar grid and notes on the right
- Full-featured controls and export options

### Tablet (768px - 1023px)
- Optimized layout with proper spacing
- All features accessible and usable

### Mobile (< 768px)
- Stacked vertical layout
- Touch-friendly buttons and date selectors
- Optimized typography and spacing
- Hidden export button to save screen space

## 🛠 Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icons
- **localStorage API**: Client-side data persistence

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (recommended: 20.x LTS)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd takeuforward\ assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   or
   ```bash
   yarn dev
   ```

4. **Open in browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The app will automatically reload when you make changes

### Build for Production

```bash
npm run build
npm start
```

## 📖 How to Use

### Selecting a Date Range
1. Click on a date in the calendar to set the **start date**
2. Click on another date to set the **end date** (the range will automatically adjust if the second date is earlier)
3. The selected range displays with:
   - **Blue highlight** for start and end dates
   - **Light blue background** for dates in between
   - **Green highlight** for today's date

### Adding Notes
1. Click in the notes section
2. Type your notes (auto-saved)
3. Use the **Save** button to confirm (optional - saves automatically)
4. Use the **Clear** button to delete all notes

### Navigation
- **← →** buttons: Browse previous/next months
- **Today** button: Jump to current month
- **Reset** button: Clear all selections and notes
- **Theme toggle** (moon/sun icon): Switch between light and dark modes

### Holiday Features
- Red dot indicators on holiday dates
- Hover over a holiday to see its name
- Includes major US holidays

### Data Export
- Click the **Download** button to export your calendar and notes as CSV
- File is automatically named with the current month and year

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles and animations
├── components/
│   ├── Calendar.tsx         # Main calendar component
│   ├── CalendarHeader.tsx   # Day headers (Mon, Tue, etc.)
│   ├── CalendarGrid.tsx     # Calendar day grid
│   ├── HeroImage.tsx        # Hero image with month overlay
│   └── NotesSection.tsx     # Notes textarea with features
├── utils/
│   ├── dateHelpers.ts       # Date calculation utilities
│   └── storage.ts           # localStorage persistence
└── public/                  # Static assets

Configuration Files:
- next.config.js            # Next.js configuration
- tailwind.config.js        # Tailwind CSS configuration
- tsconfig.json             # TypeScript configuration
- package.json              # Dependencies and scripts
```

## 🔧 Component Architecture

### Calendar.tsx (Main Component)
The orchestrator component that manages:
- Current month state
- Date range selection
- Notes management
- Theme state
- localStorage persistence

### CalendarGrid.tsx
Renders the clickable calendar days with:
- Date range visual states
- Holiday indicators
- Today highlighting
- Responsive grid layout

### HeroImage.tsx
Displays contextual imagery with:
- Month-appropriate placeholder images
- Spiral binding decoration
- Month/year overlay
- Today indicator

### NotesSection.tsx
Provides note-taking functionality with:
- Auto-save feature
- Character counter
- Clear and save buttons
- Decorative lines (wall calendar style)

## 💾 Data Persistence

Your calendar data is stored locally using browser's `localStorage`:
- **startDate**: ISO format date string of range start
- **endDate**: ISO format date string of range end
- **notes**: Your text notes
- **selectedDates**: Array of selected date strings

Data persists across:
- Browser refreshes
- Page navigation
- Browser sessions (until cache is cleared)

**Note**: Data is NOT synced across different browsers or devices. It's purely local.

## 🌐 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload the .next folder to Netlify
```

### Deploy to GitHub Pages
Not recommended for Next.js App Router. Use Vercel or Netlify instead.

## 🎨 Customization

### Change Theme Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#2563eb',
  secondary: '#1e40af',
  // ... modify colors
}
```

### Add More Holidays
Edit `src/utils/dateHelpers.ts` in the `getUSHolidays` function

### Modify Hero Images
Update the `images` array in `src/components/HeroImage.tsx`

### Adjust Responsive Breakpoints
Modify grid classes in `Calendar.tsx` (currently: `grid-cols-1 lg:grid-cols-3`)

## 🐛 Troubleshooting

### Images not loading?
- The app uses Unsplash URLs as remote images
- If network is unavailable, images won't display but app continues to work
- Fallback gradient is shown automatically

### Data not persisting?
- Check browser's localStorage is enabled
- Private/Incognito mode doesn't persist localStorage
- Try clearing browser cache

### Styles look broken?
- Ensure Tailwind CSS compiled properly: `npm run dev`
- Clear `.next` folder: `rm -rf .next && npm run dev`

## 📊 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## 📝 Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Code linting configured
- **Responsive**: Mobile-first approach
- **Accessible**: ARIA labels, semantic HTML
- **Performance**: Optimized re-renders, lazy loading ready

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a frontend engineering challenge showcasing:
- Component architecture and state management
- Responsive design principles
- CSS/Tailwind proficiency
- TypeScript skill
- UX/UI attention to detail
- Client-side data persistence

---

**Enjoy your beautiful wall calendar! 📅✨**

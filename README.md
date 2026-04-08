# Calendar Pro

A functional calendar component built with React, Next.js, and TypeScript. Features date range selection, notes section, theme toggle, and local data storage.

## Features

- Date range selection with visual states
- Notes section with auto-save
- Dark and light theme toggle
- 12 US holidays marked with indicators
- Responsive design (mobile, tablet, desktop)
- Local storage for data persistence
- CSV export functionality
- Month navigation controls
- Today quick-jump button

## Tech Stack

- Next.js 14 with App Router
- React 18.2 and TypeScript
- Tailwind CSS for styling
- Lucide React icons
- localStorage for data persistence

## Getting Started

1. Clone the repo:
```bash
git clone https://github.com/sachin9919/Calender-pro.git
cd Calendar-pro
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open http://localhost:3000 in your browser

For production build:
```bash
npm run build
npm start
```

## How to Use

**Date Range:** Click a date to set start, then click another to set the end. The dates between are highlighted.

**Notes:** Type in the notes section - it saves automatically to local storage.

**Navigation:** Use arrow buttons for previous/next months, or click Today to jump to current date.

**Theme:** Toggle between dark and light mode with the sun/moon icon.

**Export:** Click Download to save your calendar and notes as CSV.

**Reset:** Clear all selections and notes with the Reset button.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── Calendar.tsx         # Main component
│   ├── CalendarGrid.tsx     # Day grid
│   ├── CalendarHeader.tsx   # Day headers
│   ├── HeroImage.tsx        # Hero images
│   └── NotesSection.tsx     # Notes area
└── utils/
    ├── dateHelpers.ts       # Date utilities
    └── storage.ts           # localStorage helpers
```

## License

MIT

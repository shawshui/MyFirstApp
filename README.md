# TaskFlow - Modern Todo List Application

TaskFlow is a modern, mobile-first todo list application built with React, TypeScript, and Tailwind CSS. It features enhanced task management capabilities including tags, priorities, due dates, and advanced filtering.

## Features

- 📱 **Mobile-first responsive design** - Optimized for mobile and desktop
- 🏷️ **Tags system** - Organize tasks with custom tags
- 🚨 **Priority levels** - High, medium, and low priority tasks
- 📅 **Due dates** - Set and track task deadlines
- 🔍 **Advanced filtering** - Filter by priority, tags, date range, and search
- 🌓 **Dark mode** - Automatic theme switching
- 💾 **Local storage** - Data persists in browser storage
- ⚡ **Fast and lightweight** - Built with Vite for optimal performance

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **date-fns** - Date utilities
- **Lucide React** - Icons
- **Vitest** - Testing framework

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd taskflow
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking
- `npm run prepare` - Set up Git hooks

## Project Structure

```
src/
├── components/     # React components
├── contexts/      # React contexts for state management
├── hooks/         # Custom React hooks
├── utils/         # Utility functions
├── types/         # TypeScript type definitions
├── styles/        # Global styles
└── test/          # Test setup
```

## Development

### Code Quality

- ESLint and Prettier configured for code formatting
- Husky pre-commit hooks for linting
- TypeScript strict mode enabled
- React Testing Library for component testing

### Testing

Run the test suite:

```bash
npm run test
```

Run tests with UI:

```bash
npm run test:ui
```

Run tests with coverage:

```bash
npm run test:coverage
```

### Deployment

The application is a static SPA that can be deployed to any static hosting service:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

# Flowith Clone

A modern React-based clone of the Flowith AI interface, featuring a clean design with chat functionality, agent mode, and knowledge base integration.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Chat Interface**: Interactive chat with AI agents
- **Agent Mode**: Toggle between regular and agent-powered conversations
- **Knowledge Base**: Integrated knowledge management system
- **Model Selection**: Choose between different AI models
- **Mobile Responsive**: Optimized for both desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **UI Components**: Radix UI primitives

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd flowith-clone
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

## Project Structure

```
src/
├── components/          # React components
│   ├── AgentModeToggle.tsx
│   ├── ChatInterface.tsx
│   ├── ExploreSection.tsx
│   ├── KnowledgeBaseToggle.tsx
│   ├── MainContent.tsx
│   ├── MobileHeader.tsx
│   ├── ModelSelector.tsx
│   ├── NotificationBanner.tsx
│   └── Sidebar.tsx
├── data/               # Static data and configurations
│   ├── models.ts
│   └── navigation.ts
├── types/              # TypeScript type definitions
│   └── common.ts
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Components

### Core Components

- **App**: Main application wrapper
- **Sidebar**: Navigation sidebar with menu items
- **MainContent**: Primary content area with chat interface
- **ChatInterface**: Interactive chat input and controls
- **MobileHeader**: Mobile-optimized header

### Feature Components

- **AgentModeToggle**: Switch between regular and agent modes
- **ModelSelector**: Choose AI model for conversations
- **KnowledgeBaseToggle**: Enable/disable knowledge base integration
- **NotificationBanner**: Display system notifications
- **ExploreSection**: Explore additional features

## Styling

The project uses Tailwind CSS for styling with:
- Custom color palette matching the original design
- Responsive breakpoints for mobile/desktop
- Custom font integration (Geist Mono)
- Gradient backgrounds and glassmorphism effects

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Original design inspiration from Flowith.io
- Built with modern React and TypeScript best practices
- UI components powered by Radix UI and Tailwind CSS

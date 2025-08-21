# Accessible Multilingual Web Page

A modern, accessible web page with multilingual support (English/Arabic), RTL mode, and full WCAG 2.1 compliance.

## Features

### 🌍 Multilingual Support
- **English** and **Arabic** language support
- Automatic **RTL (Right-to-Left)** mode for Arabic
- Language switcher with proper ARIA attributes

### ♿ Accessibility (WCAG 2.1 Compliant)
- **Keyboard navigation** support
- **Screen reader** friendly with proper ARIA labels
- **High contrast** colors for better readability
- **Skip to content** link for keyboard users
- **Focus management** in modal dialogs
- **Text-to-speech** functionality using Web Speech API

### 📱 Responsive Design
- **Mobile-first** approach
- Optimized for **desktop** and **mobile** devices
- Flexible layout that adapts to different screen sizes

### 🎯 Core Functionality
- Main content with **title** and **description**
- **"More Info"** button that opens an accessible modal
- **"Speak Text"** button for text-to-speech functionality
- **Language switcher** for English/Arabic

## Technical Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Internationalization**: react-i18next
- **Styling**: Pure CSS with RTL support
- **Accessibility**: Web Speech API, ARIA attributes, keyboard navigation

## Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd test_rtl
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

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   └── Modal.tsx          # Accessible modal component
├── hooks/
│   └── useSpeechSynthesis.ts  # Text-to-speech hook
├── i18n/
│   ├── index.ts           # i18n configuration
│   └── locales/
│       ├── en.json        # English translations
│       └── ar.json        # Arabic translations
├── styles/
│   └── global.css         # Global styles with RTL support
├── App.tsx                # Main application component
└── main.tsx              # Application entry point
```

## Accessibility Features

### Keyboard Navigation
- **Tab**: Navigate between interactive elements
- **Enter/Space**: Activate buttons and controls
- **Escape**: Close modal dialogs
- **Shift+Tab**: Navigate backwards

### Screen Reader Support
- Proper heading structure (h1, h2)
- Descriptive ARIA labels and descriptions
- Live regions for dynamic content
- Screen reader only content for context

### Visual Accessibility
- High contrast colors (WCAG AA compliant)
- Clear focus indicators
- Scalable fonts and responsive design
- Support for reduced motion preferences

## Browser Support

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

**Note**: Text-to-speech functionality requires a modern browser with Web Speech API support.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test for accessibility compliance
5. Submit a pull request

## License

This project is licensed under the MIT License.
# Text Editor App

A modern, feature-rich text editor application built with React and Vite. This is an exercise project from the CodeWithHarry React learning course that demonstrates text manipulation, state management, and component-based architecture.

## Description

Text Editor App is a lightweight, user-friendly web application that provides essential text editing and analysis tools. The app allows users to edit, transform, and analyze text with real-time statistics and clipboard functionality. It features a clean, intuitive interface with multiple pages including an about section and contact information.

## Features

- ✏️ **Live Text Editing** - Real-time text input with instant feedback
- 📊 **Text Statistics** - Display live counts for:
  - Words count
  - Character count (excluding spaces)
  - Vowels count
- 🔤 **Text Transformation**:
  - Convert text to UPPERCASE
  - Convert text to lowercase
- 👁️ **Preview Mode** - Toggle visibility to preview your text content
- 📋 **Clipboard Operations**:
  - Copy text to clipboard
  - Paste text from clipboard
- 🔔 **Alert Notifications** - User feedback for actions (copy, paste, errors)
- 🧭 **Multi-Page Navigation** - React Router integration with:
  - Home page (Text Editor)
  - About page with nested routes
  - Contact information
  - Address details
- ⚡ **Fast Development** - Built with Vite for quick hot module replacement (HMR)

## Installation

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Steps

1. **Clone or download the project**

   ```bash
   cd "Text-Editor-Learning-React"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will typically run at `http://localhost:5173` (Vite default)

## Usage

### Running the Application

**Development Mode:**

```bash
npm run dev
```

Starts the development server with hot module replacement.

**Build for Production:**

```bash
npm run build
```

Generates an optimized production build in the `dist` folder.

**Preview Production Build:**

```bash
npm run preview
```

Serves the production build locally for testing.

**Lint Code:**

```bash
npm run lint
```

Checks code quality using ESLint.

### Using the Text Editor

1. **Enter Text** - Start typing in the textarea provided
2. **View Statistics** - Watch the word, character, and vowel counts update in real-time
3. **Transform Text** - Use the buttons to convert text to uppercase or lowercase
4. **Copy/Paste** - Use clipboard buttons to copy text or paste from your clipboard
5. **Preview** - Toggle the preview mode to see your text in a different view
6. **Navigate** - Use the navigation bar to visit other pages (About, Contact, Address)

<!-- ## Project Structure

```
src/
├── components/
│   ├── Text-Editor.jsx       # Main text editor component
│   ├── Navbar.jsx            # Navigation component
│   ├── Button.jsx            # Reusable button component
│   ├── InfoDiv.jsx           # Statistics display component
│   ├── PreviewContainer.jsx  # Preview display component
│   ├── AlertBox.jsx          # Alert notification component
│   ├── About.jsx             # About page
│   ├── Contact.jsx           # Contact information
│   └── Address.jsx           # Address details
├── helperFunctions/
│   ├── handlers.js           # Event handler functions
│   └── getters.js            # Utility getter functions
├── App.jsx                   # Main app component with routing
├── main.jsx                  # Entry point
└── index.css                 # Global styles
``` -->

## Technologies Used

- **React 19.2** - UI library for building components
- **React Router DOM 7.13** - Client-side routing
- **Vite 7.3** - Modern build tool and dev server
- **JavaScript ES6+** - Modern JavaScript features
- **Vanilla CSS** - Styling

## Learning Outcomes

This project demonstrates:

- React hooks (useState)
- Component-based architecture
- React Router for multi-page navigation
- State management
- Event handling
- Clipboard API usage
- Helper functions and code organization
- Responsive component design

## Author

Created as part of the CodeWithHarry React learning course.

## License

This project is open source and available for educational purposes.

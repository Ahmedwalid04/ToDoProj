// ============================================================================
// REACT APPLICATION ENTRY POINT
// ============================================================================
// This file is the starting point of our React application
// It connects React to the HTML document (the DOM)

// IMPORT: StrictMode - A tool that helps detect potential problems
// It activates additional checks and warnings in development mode
import { StrictMode } from 'react'

// IMPORT: createRoot - The new React 18+ way to render apps
// This replaces the old ReactDOM.render() method
import { createRoot } from 'react-dom/client'

// IMPORT: Global styles
// This CSS file contains our Tailwind CSS setup and any global styles
import './index.css'

// IMPORT: Our main App component
// This is the root component that contains our entire application
import App from './App.jsx'

// ============================================================================
// RENDER THE APP
// ============================================================================
// Step 1: Find the HTML element with id="root" (defined in index.html)
// Step 2: Create a React root from that element
// Step 3: Render our <App /> component inside it

createRoot(document.getElementById('root')).render(
  // StrictMode wrapper helps identify potential problems:
  // - Warns about deprecated lifecycle methods
  // - Warns about legacy string ref API
  // - Detects unexpected side effects
  // Note: StrictMode only runs in development, not production
  <StrictMode>
    {/* Our main App component - everything starts here! */}
    <App />
  </StrictMode>,
)

// ============================================================================
// FLOW EXPLANATION
// ============================================================================
// 1. index.html loads and creates a <div id="root"></div>
// 2. This file (main.jsx) runs
// 3. React finds the #root element
// 4. React renders our <App /> component inside it
// 5. The App component returns JSX that becomes real DOM elements
// 6. User sees the application in the browser!


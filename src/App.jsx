// ============================================================================
// REACT IMPORTS
// ============================================================================
// React is the library that allows us to build user interfaces with components
// useState is a React Hook that lets us add state to functional components
import React, { useState } from 'react';

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
// This is a functional component - the modern way to write React components
// 'export default' allows us to import this component in other files
export default function App() {
  
  // ==========================================================================
  // STATE MANAGEMENT WITH useState HOOK
  // ==========================================================================
  // State in React represents data that can change over time
  // When state changes, React automatically re-renders the component
  
  // STATE 1: 'todos' - Managing our list of todo items
  // -----------------------------------------------------------------------
  // useState returns an array with two elements:
  //   [0] = current state value (todos)
  //   [1] = function to update that state (setTodos)
  // We use array destructuring to get both values
  const [todos, setTodos] = useState([]);
  // Initial value: [] (empty array means no todos yet)
  // Each todo will be an object with: { id, text, completed }

  // STATE 2: 'inputValue' - Managing the input field text
  // -----------------------------------------------------------------------
  const [inputValue, setInputValue] = useState('');
  // Initial value: '' (empty string)
  // This creates a "controlled component" - React controls the input's value

  // ==========================================================================
  // EVENT HANDLER FUNCTIONS
  // ==========================================================================
  // These functions handle user interactions and update state accordingly
  
  /**
   * HANDLER 1: handleInputChange
   * -----------------------------------------------------------------------
   * Purpose: Updates state as user types in the input field
   * When called: Every keystroke in the input box
   * Concept: Two-way data binding / Controlled Components
   * 
   * @param {Event} e - The event object from the input field
   */
  const handleInputChange = (e) => {
    // e.target refers to the input element that triggered this event
    // e.target.value is the current text in that input
    setInputValue(e.target.value);
    // Calling setInputValue triggers a re-render with the new value
  };

  /**
   * HANDLER 2: handleSubmit
   * -----------------------------------------------------------------------
   * Purpose: Adds a new todo to the list when form is submitted
   * When called: User presses Enter or clicks the "Add" button
   * Concepts: Forms, State Updates, Immutability, Event Prevention
   * 
   * @param {Event} e - The form submit event
   */
  const handleSubmit = (e) => {
    // STEP 1: Prevent default form behavior
    e.preventDefault();
    // By default, forms reload the page on submit - we don't want that!
    
    // STEP 2: Validation - Don't add empty todos
    if (inputValue.trim() === '') return;
    // trim() removes whitespace from both ends
    
    // STEP 3: Create a new todo object
    const newTodo = {
      id: Date.now(),        // Unique ID (timestamp in milliseconds)
      text: inputValue,      // The todo text from input
      completed: false,      // All new todos start as incomplete
    };
    
    // STEP 4: Update state IMMUTABLY
    // IMPORTANT: Never modify state directly! Always create new arrays/objects
    // The spread operator (...) creates a NEW array with all old items + new item
    setTodos([...todos, newTodo]);
    // This triggers a re-render with the updated todos list
    
    // STEP 5: Reset the input field
    setInputValue('');
    // Clears the input box, ready for the next todo
  };

  /**
   * HANDLER 3: handleDeleteTodo
   * -----------------------------------------------------------------------
   * Purpose: Removes a todo from the list
   * When called: User clicks the delete (X) button
   * Concepts: Array filtering, Immutability, Passing data up
   * 
   * @param {number} idToDelete - The unique ID of the todo to remove
   */
  const handleDeleteTodo = (idToDelete) => {
    // The filter() method creates a NEW array with items that pass the test
    // We keep all todos EXCEPT the one matching idToDelete
    const updatedTodos = todos.filter((todo) => todo.id !== idToDelete);
    // todo.id !== idToDelete returns true for all todos we want to KEEP
    
    // Update state with the filtered array
    setTodos(updatedTodos);
    // React will re-render and the deleted todo will be gone
  };

  /**
   * HANDLER 4: handleToggleComplete
   * -----------------------------------------------------------------------
   * Purpose: Marks a todo as completed or incomplete
   * When called: User clicks the checkbox on a todo
   * Concepts: Array mapping, Immutability, Conditional logic
   * 
   * @param {number} idToToggle - The unique ID of the todo to toggle
   */
  const handleToggleComplete = (idToToggle) => {
    // The map() method creates a NEW array by transforming each item
    // We go through each todo and update the one that matches
    const updatedTodos = todos.map((todo) => {
      // Check if this is the todo we want to toggle
      if (todo.id === idToToggle) {
        // Create a NEW object with the 'completed' property flipped
        // The spread operator (...todo) copies all existing properties
        // Then we override just the 'completed' property
        return { ...todo, completed: !todo.completed };
        // !todo.completed flips true ↔ false
      }
      // For all other todos, return them unchanged
      return todo;
    });
    
    // Update state with the modified array
    setTodos(updatedTodos);
  };

  // ==========================================================================
  // JSX RENDER
  // ==========================================================================
  // JSX looks like HTML but it's actually JavaScript
  // React transforms JSX into JavaScript function calls
  // Rules: 1) Must return a single parent element
  //        2) Use className instead of class
  //        3) Use camelCase for attributes (onClick, not onclick)
  
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6"
      data-theme="dark" // DaisyUI theme attribute
    >
      {/* Container for centering and max-width */}
      <div className="max-w-2xl w-full">
        
        {/* ================================================================= */}
        {/* HEADER SECTION */}
        {/* ================================================================= */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
            ✨ React To-Do List
          </h1>
          <p className="text-gray-400 text-lg">
            Master React fundamentals through building
          </p>
        </div>

        {/* ================================================================= */}
        {/* INPUT FORM SECTION */}
        {/* ================================================================= */}
        {/* Concept: Forms in React with controlled components */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 mb-6 border border-white/20">
          <form onSubmit={handleSubmit} className="flex gap-3">
            {/* CONTROLLED INPUT */}
            {/* The input's value is controlled by React state (inputValue) */}
            {/* onChange updates state on every keystroke */}
            <input
              type="text"
              placeholder="What needs to be done? ✏️"
              className="flex-1 px-4 py-3 bg-white/5 border-2 border-purple-500/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all"
              value={inputValue}
              onChange={handleInputChange}
            />
            {/* SUBMIT BUTTON */}
            {/* type="submit" triggers the form's onSubmit handler */}
            <button 
              type="submit" 
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
            >
              Add ➕
            </button>
          </form>
        </div>

        {/* ================================================================= */}
        {/* TODO LIST SECTION */}
        {/* ================================================================= */}
        {/* Concepts: List Rendering, Conditional Rendering, Keys */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span>📋</span> Your Tasks
            {/* Display count badge */}
            <span className="text-sm font-normal bg-purple-500/30 px-3 py-1 rounded-full">
              {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
            </span>
          </h2>
          
          <div className="space-y-3">
            {/* CONDITIONAL RENDERING: Show message when list is empty */}
            {/* This uses the && operator: if left side is true, render right side */}
            {todos.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <p className="text-6xl mb-4">🎯</p>
                <p className="text-lg">No tasks yet!</p>
                <p className="text-sm">Add your first task above to get started.</p>
              </div>
            )}

            {/* LIST RENDERING: Using map() to render each todo */}
            {/* map() transforms an array into JSX elements */}
            {/* CRITICAL: Each item needs a unique 'key' prop for React to track it */}
            {todos.map((todo) => (
              <div
                key={todo.id} // Key helps React identify which items changed/added/removed
                className="group flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all"
              >
                {/* CHECKBOX - Controlled by 'completed' state */}
                <input
                  type="checkbox"
                  checked={todo.completed} // Controlled component
                  onChange={() => handleToggleComplete(todo.id)} // Arrow function passes the ID
                  className="w-5 h-5 rounded border-2 border-purple-500 text-purple-500 focus:ring-2 focus:ring-purple-400 cursor-pointer"
                />
                
                {/* TODO TEXT - Conditional styling based on completed state */}
                {/* Template literals allow dynamic className values */}
                <span
                  className={`flex-1 text-lg transition-all ${
                    todo.completed 
                      ? 'line-through text-gray-500' // If completed: strikethrough + gray
                      : 'text-white' // If not completed: normal + white
                  }`}
                >
                  {todo.text} {/* Display the todo text */}
                </span>
                
                {/* DELETE BUTTON */}
                {/* onClick receives a function that calls handleDeleteTodo with this todo's ID */}
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 px-3 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg transition-all transform hover:scale-110"
                  aria-label="Delete task" // Accessibility: screen readers
                >
                  {/* SVG Icon for delete */}
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth="2" 
                      d="M6 18L18 6M6 6l12 12" 
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* FOOTER - Learning Tips */}
        {/* ================================================================= */}
        <div className="mt-6 text-center text-gray-400 text-sm">
          <p>💡 React Concepts Used: State, Hooks, Props, Events, Conditional & List Rendering</p>
        </div>
      </div>
    </div>
  );
}
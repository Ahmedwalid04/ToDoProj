# 📚 React Concepts Quick Reference

This document explains the core React concepts used in this Todo app.

---

## 1️⃣ **Components**

### What are they?
Components are reusable pieces of UI. Think of them as JavaScript functions that return HTML (JSX).

### Example from our app:
```javascript
function App() {
  return <div>Hello!</div>
}
```

### Key Points:
- Components start with a **capital letter** (App, not app)
- They return **JSX** (looks like HTML)
- Can be reused multiple times

---

## 2️⃣ **JSX (JavaScript XML)**

### What is it?
JSX lets you write HTML-like code in JavaScript files.

### Differences from HTML:
| HTML | JSX |
|------|-----|
| `class="..."` | `className="..."` |
| `onclick="..."` | `onClick={...}` |
| `for="..."` | `htmlFor="..."` |
| Lowercase events | camelCase events |

### Example:
```javascript
// JSX
const element = <h1 className="title">Hello!</h1>

// Gets compiled to:
const element = React.createElement('h1', {className: 'title'}, 'Hello!')
```

---

## 3️⃣ **State (useState Hook)**

### What is state?
State is data that can change over time. When state changes, React re-renders the component.

### Syntax:
```javascript
const [value, setValue] = useState(initialValue)
```

- `value`: Current state
- `setValue`: Function to update state
- `initialValue`: Starting value

### Example from our app:
```javascript
const [todos, setTodos] = useState([])  // Array of todos
const [inputValue, setInputValue] = useState('')  // Input text
```

### Rules:
✅ **DO:** Create new arrays/objects when updating
```javascript
setTodos([...todos, newTodo])  // ✅ Creates new array
```

❌ **DON'T:** Mutate state directly
```javascript
todos.push(newTodo)  // ❌ Mutates existing array
setTodos(todos)      // ❌ React won't detect change
```

---

## 4️⃣ **Props**

### What are props?
Props (properties) are arguments passed to components, like function parameters.

### Example:
```javascript
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>
}

// Usage:
<Greeting name="Sarah" />  // Output: Hello, Sarah!
```

### In our app:
We don't explicitly use props between components, but we pass data to event handlers:
```javascript
onClick={() => handleDeleteTodo(todo.id)}
// todo.id is being passed as an argument
```

---

## 5️⃣ **Event Handling**

### Syntax:
Events in React use camelCase and receive a function (not a string).

### Common Events:
```javascript
onClick={() => doSomething()}      // Click
onChange={(e) => handleChange(e)}  // Input change
onSubmit={(e) => handleSubmit(e)}  // Form submit
onKeyDown={(e) => handleKey(e)}    // Key press
```

### Event Object:
```javascript
const handleChange = (e) => {
  e.preventDefault()  // Prevent default behavior
  e.target.value      // Get input value
  e.target.checked    // Get checkbox state
}
```

---

## 6️⃣ **Controlled Components**

### What are they?
Form elements whose value is controlled by React state.

### Example from our app:
```javascript
<input
  value={inputValue}                    // React controls value
  onChange={(e) => setInputValue(e.target.value)}  // Update state on change
/>
```

### Flow:
1. User types → `onChange` fires
2. `setInputValue` updates state
3. React re-renders with new value
4. Input shows updated value

---

## 7️⃣ **List Rendering**

### Using map():
Transform an array into JSX elements.

### Syntax:
```javascript
{array.map((item) => (
  <div key={item.id}>
    {item.text}
  </div>
))}
```

### Key Prop:
**Always** include a unique `key` prop for each item!

✅ **Good keys:**
```javascript
key={todo.id}           // Unique ID
key={user.email}        // Unique identifier
```

❌ **Bad keys:**
```javascript
key={index}             // Avoid using array index
key={Math.random()}     // Never use random values
```

### Why keys matter:
- Helps React identify which items changed
- Improves performance
- Prevents bugs with component state

---

## 8️⃣ **Conditional Rendering**

### Method 1: Logical AND (&&)
```javascript
{condition && <div>Show this if true</div>}
```

Example:
```javascript
{todos.length === 0 && <p>No tasks yet!</p>}
// Shows message only when todos array is empty
```

### Method 2: Ternary Operator
```javascript
{condition ? <div>True</div> : <div>False</div>}
```

Example:
```javascript
<span className={todo.completed ? 'line-through' : ''}>
  {todo.text}
</span>
// Adds 'line-through' class if completed is true
```

### Method 3: If/Else (outside JSX)
```javascript
let content
if (todos.length === 0) {
  content = <p>No tasks</p>
} else {
  content = <TodoList />
}

return <div>{content}</div>
```

---

## 9️⃣ **Array Methods (Essential for React)**

### map() - Transform items
```javascript
const numbers = [1, 2, 3]
const doubled = numbers.map(num => num * 2)  // [2, 4, 6]
```

### filter() - Remove items
```javascript
const numbers = [1, 2, 3, 4]
const evens = numbers.filter(num => num % 2 === 0)  // [2, 4]
```

### find() - Find one item
```javascript
const users = [{id: 1, name: 'John'}, {id: 2, name: 'Jane'}]
const user = users.find(u => u.id === 2)  // {id: 2, name: 'Jane'}
```

---

## 🔟 **Spread Operator (...)**

### For Arrays:
```javascript
const arr1 = [1, 2, 3]
const arr2 = [...arr1, 4, 5]  // [1, 2, 3, 4, 5]

// Add to beginning
const arr3 = [0, ...arr1]  // [0, 1, 2, 3]
```

### For Objects:
```javascript
const user = { name: 'John', age: 30 }
const updated = { ...user, age: 31 }  // { name: 'John', age: 31 }
```

### In our app:
```javascript
// Add new todo
setTodos([...todos, newTodo])

// Toggle completed
return { ...todo, completed: !todo.completed }
```

---

## 1️⃣1️⃣ **React Component Lifecycle**

### Simplified Flow:
1. **Mount**: Component appears on screen
2. **Update**: State or props change → re-render
3. **Unmount**: Component removed from screen

### In our app:
```javascript
// Initial render (mount)
const [todos, setTodos] = useState([])  // todos = []

// User adds todo
setTodos([...todos, newTodo])  // State update → re-render

// Component shows updated list
```

---

## 💡 **Best Practices**

### 1. Name Event Handlers with "handle"
```javascript
handleClick, handleSubmit, handleChange
```

### 2. Keep Components Small
If a component gets too big, split it into smaller ones.

### 3. Use Meaningful Names
```javascript
// Good
const [isLoading, setIsLoading] = useState(false)

// Bad
const [x, setX] = useState(false)
```

### 4. One Component Per File (usually)
Makes code easier to find and maintain.

### 5. Comment Complex Logic
Help your future self understand why you did something!

---

## 🎯 **Common Patterns in React**

### Pattern 1: Passing Callbacks
```javascript
// Parent
const handleDelete = (id) => { /* ... */ }

// Child
<button onClick={() => handleDelete(todo.id)}>Delete</button>
```

### Pattern 2: Computed Values
```javascript
const completedCount = todos.filter(t => t.completed).length
const activeCount = todos.length - completedCount
```

### Pattern 3: Conditional Classes
```javascript
className={`base-class ${isActive ? 'active' : ''}`}
```

---

## 🐛 **Debugging Tips**

### 1. Use console.log
```javascript
const handleSubmit = (e) => {
  console.log('Submit triggered!', inputValue)
  // ... rest of code
}
```

### 2. React DevTools
Install the React DevTools browser extension to inspect components and state.

### 3. Check the Console
React often gives helpful error messages in the browser console.

### 4. Common Errors:

**"Objects are not valid as a React child"**
- Trying to render an object directly: `{todo}` ❌
- Fix: Render specific properties: `{todo.text}` ✅

**"Each child should have a unique key prop"**
- Missing `key` in list items
- Fix: Add `key={item.id}` ✅

**Component not re-rendering**
- Probably mutating state directly
- Fix: Always create new arrays/objects ✅

---

## 📖 **Further Learning**

1. **useEffect Hook**: Side effects (API calls, subscriptions)
2. **Custom Hooks**: Reusable stateful logic
3. **Context API**: Share state across components
4. **React Router**: Multi-page applications
5. **Forms Libraries**: Formik, React Hook Form
6. **State Management**: Redux, Zustand, Jotai

---

**Remember:** The best way to learn is by building! Experiment, break things, and fix them. That's how you become a React pro! 🚀

import { useState } from 'react';
import './App.css'
import { Counter } from './features/counter/counter.jsx';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const handleAdd = () => {
    if (!inputValue.trim()) return;
    setTodos([...todos, {
      id: Date.now(),
      title: inputValue.trim(),
      achieved: false
    }]
    )
    setInputValue("")
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) => todo.id === id ? { ...todo, achieved: !todo.achieved } : todo)
    )
  };

  const filterTodo = todos.filter((todo) => {
    if (filter == 'notAchieved') return !todo.achieved;
    if (filter == 'achieved') return todo.achieved;
    return 'all'
  }).filter((todo) => todo.title.toLowerCase().includes(searchTerm.toLowerCase()))



  return (
    <>
      <div className="app-background">
        <div className="glass-container">
          <header className="app-header">
            <h1>My Focus</h1>
            <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          </header>
          <div className="controls">
            <input
              type="text" placeholder="Search tasks..." className="search-bar" value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="filter-tabs">
              <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => setFilter('all')}
              >All</button>
              <button
                className={filter === 'notAchieved' ? 'active' : ''}
                onClick={() => setFilter('notAchieved')}
              >Not-Achieved</button>
              <button
                className={filter === 'achieved' ? 'active' : ''}
                onClick={() => setFilter('achieved')}
              >Done</button>
            </div>
          </div>
          <div className="todo-list">
            {filterTodo.map(todo => (
              <div key={todo.id} className={`todo-card ${todo.achieved ? 'done' : ''}`}>
                <div className="card-content" onClick={() => handleToggle(todo.id)}>
                  <div className="checkbox-circle"></div>
                  <span className="task-text">{todo.title}</span>
                </div>
                <button className="delete-btn" onClick={() => handleDelete(todo.id)}>
                  ×
                </button>
              </div>
            ))}

            {todos.length === 0 && <p className="empty-state">No tasks here. Relax!</p>}
          </div>
          <div className="input-area">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
            <button className="add-btn" onClick={handleAdd}>+</button>
          </div>

        </div>
      </div>
      {/* <Counter /> */}
    </>
  )
}

export default App

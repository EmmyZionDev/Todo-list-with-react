import './App.css'
import Button from './components/button/button'
import Input from './components/input/Input'
import TodoItems from './components/todo-items/todo-items'
import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");

  const addTodos = () => {
    if (!inputText.trim()) return;
    setTodos((e) => [...e, { id: todos.length + 1, text: inputText, onEdit: false, completed: false }]);
    setInputText("")
  }

  const editTodos = (id, text) => {
    const editedTodos = todos.map((e) => {
      if (id === e.id) {
        e.text = text
      }
      return e
    })
    setTodos(editedTodos)
  }

  const onSave = (id) => {
    const savedTodos = todos.map((e) => {
      if (id === e.id) {
        e.onEdit = false
      }
      return e
    })
    setTodos(savedTodos)
  }

  const toEdit = (id) => {
    const editingMode = todos.map((e) => {
      if (id === e.id) {
        e.onEdit = true
      }
      return e
    })
    setTodos(editingMode)
  }

  const deleteTodos = (id) => {
    const deletedTodos = todos.filter((e) => e.id !== id);
    setTodos(deletedTodos)
  }

  const toggleCompleted = (id) => {
    const updatedTodos = todos.map((e) => {
      if (id === e.id) {
        e.completed = !e.completed
      }
      return e
    })
    setTodos(updatedTodos)
  }

  return (
    <>
      <div className='todo-app'>
        <h3>To-Do List</h3>
        <div className='todo-form'>
          <Input setInputText={setInputText} inputText={inputText} />
          <Button style={{
            backgroundColor: "#000",
            color: "white",
            border: "none",
            paddingBlock: 10,
            paddingInline: 20,
            borderRadius: 4,
            cursor: "pointer"
          }}
            action={addTodos}>Add</Button>
        </div>

        <div className='todo-list-holder'>
          <h4>Active Tasks</h4>
          {
            todos.filter(e => !e.completed).map((e) => (
              <TodoItems key={e.id}
                info={e}
                toEdit={toEdit}
                editTodos={editTodos}
                onSave={onSave}
                deleteTodos={deleteTodos}
                toggleCompleted={toggleCompleted}
              />
            ))
          }

          <h4>Completed Tasks</h4>
          {
            todos.filter(e => e.completed).map((e) => (
              <TodoItems key={e.id}
                info={e}
                toEdit={toEdit}
                editTodos={editTodos}
                onSave={onSave}
                deleteTodos={deleteTodos}
                toggleCompleted={toggleCompleted}
              />
            ))
          }
        </div>
      </div>
    </>
  )
}

export default App

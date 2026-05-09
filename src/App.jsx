import { useEffect, useState } from "react"
import "./App.css"

const API = import.meta.env.VITE_API_URL

export default function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState("")

  async function loadTodos() {
    const res = await fetch(API)
    const data = await res.json()

    setTodos(data)
  }

  useEffect(() => {
    loadTodos()
  }, [])

  async function addTodo() {
    if (!text) return

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json"
      },
      body: JSON.stringify({
        text
      })
    })

    setText("")

    loadTodos()
  }

  async function deleteTodo(id) {
    await fetch(`${API}?id=${id}`, {
      method: "DELETE"
    })

    loadTodos()
  }

  return (
    <div className="container">
      <h1>Todo App 🚀</h1>

      <div className="input-group">
        <input
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          placeholder="Add todo..."
        />

        <button onClick={addTodo}>
          Add
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>

            <button
              onClick={() =>
                deleteTodo(todo.id)
              }
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
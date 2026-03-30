import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom'
import {
  retrieveAllTodosForUsernameApi,
  deleteTodoApi,
  toggleTodoDoneApi
} from "./api/TodoApiService"
import { useAuth } from "./security/AuthContext"

function ListTodosComponent() {
  const authContext = useAuth()
  const username = authContext.username
  const navigate = useNavigate()

  const [todos, setTodos] = useState([])
  const [message, setMessage] = useState(null)
  const [filter, setFilter] = useState("all") // all | completed | pending
  const [sortColumn, setSortColumn] = useState("description") // default sorting column
  const [sortOrder, setSortOrder] = useState("asc") // asc | desc

  useEffect(() => refreshTodos(), [])

  function refreshTodos() {
    retrieveAllTodosForUsernameApi(username)
      .then(response => {
        setTodos(response.data)
      })
      .catch(error => console.log(error))
  }

  function deleteTodo(id) {
    deleteTodoApi(username, id)
      .then(() => {
        setMessage("Task Deleted Successfully!")
        refreshTodos()
      })
      .catch(error => console.log(error))
  }

  function updateTodo(id) {
    navigate(`/todo/${id}`)
  }

  function addNewTodo() {
    navigate(`/todo/-1`)
  }

  function toggleTodoDone(id, done) {
    toggleTodoDoneApi(username, id)
      .then(() => {
        setTodos(
          todos.map((todo) =>
            todo.id === id ? { ...todo, done: !done } : todo
          )
        )
        setMessage("Task status updated successfully!")
      })
      .catch((error) => {
        console.error(error)
        setMessage("Failed to update task status.")
      })
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.done === true
    if (filter === "pending") return todo.done === false
    return true
  })

  const sortedTodos = [...filteredTodos].sort((a, b) => {
    const aValue = a[sortColumn]
    const bValue = b[sortColumn]

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1
    return 0
  })

  const handleSort = (column) => {
    if (column === sortColumn) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortOrder("asc")
    }
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Welcome to Task App</h1>

      {message && <div className="alert alert-warning">{message}</div>}

      <div className="row mb-3">
        <div className="col-md-4">
          <label className="form-label fw-bold">Filter Tasks</label>
          <select
            className="form-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Active</option>
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
                <th>Action</th>
              <th onClick={() => handleSort("description")} style={{ cursor: "pointer" }}>
                Description {sortColumn === "description" && (sortOrder === "asc" ? "↑" : "↓")}
              </th>
              <th onClick={() => handleSort("done")} style={{ cursor: "pointer" }}>
                Is Done? {sortColumn === "done" && (sortOrder === "asc" ? "↑" : "↓")}
              </th>
              <th onClick={() => handleSort("targetDate")} style={{ cursor: "pointer" }}>
                Target Date {sortColumn === "targetDate" && (sortOrder === "asc" ? "↑" : "↓")}
              </th>
              <th>Delete</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {sortedTodos.map((todo) => (
              <tr key={todo.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodoDone(todo.id, todo.done)}
                  />
                </td>
                <td>{todo.description}</td>
                <td>
                  {todo.done ? (
                    <span className="p-2 bg-success text-white rounded">
                      Completed
                    </span>
                  ) : (
                    <span className="p-2 rounded bg-danger text-white">
                     Active
                    </span>
                  )}
                </td>
                <td>{new Date(todo.targetDate).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-warning"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-success"
                    onClick={() => updateTodo(todo.id)}
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="btn btn-success mt-4" onClick={addNewTodo}>
        Add New Todo
      </button>
    </div>
  )
}

export default ListTodosComponent
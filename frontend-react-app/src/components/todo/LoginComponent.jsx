import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import { useAuth } from './security/AuthContext'

function LoginComponent() {

    const [username, setUsername] = useState('')

    const [password, setPassword] = useState('')

    const [showErrorMessage, setShowErrorMessage] = useState(false)

    const navigate = useNavigate()

    const authContext = useAuth()

    function handleUsernameChange(event) {
        setUsername(event.target.value)
    }

    function handlePasswordChange(event) {
        setPassword(event.target.value)
    }

    async function handleSubmit() {
        if(await authContext.login(username, password)){
            navigate(`/todos`)
        } else {
            setShowErrorMessage(true)
        }
    }

    return (
       <div className="container d-flex justify-content-center">
  <div className="card shadow p-4" style={{ width: "100%", maxWidth: "500px" }}>
    <h1 className="text-center mb-4">Login</h1>

    {showErrorMessage && (
      <div className="alert alert-danger" role="alert">
        Authentication Failed. Please check your credentials.
      </div>
    )}

    <div className="LoginForm">
      <div className="mb-3">
        <label className="form-label">User Name:</label>
        <input
          type="text"
          name="username"
          value={username}
          onChange={handleUsernameChange}
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password:</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={handlePasswordChange}
          className="form-control"
        />
      </div>

      <div className="d-grid">
        <button
          type="button"
          name="login"
          onClick={handleSubmit}
          className="btn btn-primary"
        >
          Login
        </button>
      </div>
    </div>
  </div>
</div>
    )
}

export default LoginComponent
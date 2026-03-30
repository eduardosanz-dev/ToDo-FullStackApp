import {Link} from 'react-router-dom'
import { useAuth } from './security/AuthContext'

function HeaderComponent() {

    const authContext = useAuth()
    const isAuthenticated = authContext.isAuthenticated

    function logout() {
        authContext.logout()
    }

    return (
        
        <header className="border-bottom border-light border-5 mb-5 ">
            <div className="container-fluid">
                <div className="row">
                   <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid">
    <a className="navbar-brand ms-2 fs-2 fw-bold text-black" href="/">Full Stack TaskApp</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          {isAuthenticated && <Link className="nav-link" to="/welcome/in28minutes">Home</Link>}
        </li>
        <li className="nav-item">
          {isAuthenticated && <Link className="nav-link" to="/todos">Todos</Link>}
        </li>
      </ul>
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          {!isAuthenticated && <Link className="nav-link" to="/login">Login</Link>}
        </li>
        <li className="nav-item">
          {isAuthenticated && <Link className="nav-link" to="/logout" onClick={logout}>Logout</Link>}
        </li>
      </ul>
    </div>
  </div>
</nav>
                </div>
            </div>
        </header>

    )
}

export default HeaderComponent
import { Link } from 'react-router-dom'
import { FaNewspaper } from 'react-icons/fa'
function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">  <FaNewspaper className="me-2" /> NewsHub </Link>
        <div className="ms-auto">
          <Link to="/" className="btn btn-outline-light me-2">  Home </Link>
          <Link to="/add" className="btn btn-primary">  + Add Article </Link>
        </div>
      </div>
    </nav>
  )
}

export default Header

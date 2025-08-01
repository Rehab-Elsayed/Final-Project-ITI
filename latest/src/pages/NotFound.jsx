import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: '70vh' }}>
      <h1 className="text-danger display-4">404</h1>
      <p className="lead">Ooooops! Page not founded.</p>
      <Link to="/" className="btn btn-primary mt-3">
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound
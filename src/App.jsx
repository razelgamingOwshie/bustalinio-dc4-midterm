import {
  Link,
  Route,
  Routes,
  useLocation
} from 'react-router-dom'

import EvilEye from './components/EvilEye'

import Home from './pages/Home'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Register from './pages/Register'
import Confirmation from './pages/Confirmation'

import './App.css'

function Navbar() {
  const location =
    useLocation()

  return (
    <nav className="navbar navbar-expand-lg event-navbar">
      <div className="container">
        <Link
          to="/"
          className="navbar-brand event-brand"
        >
          <span className="brand-eye">
            <i className="bi bi-eye"></i>
          </span>

          <span>
            EVENT
            <strong>
              HUB
            </strong>
          </span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavigation"
          aria-controls="mainNavigation"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list text-white fs-2"></i>
        </button>

        <div
          className="collapse navbar-collapse"
          id="mainNavigation"
        >
          <div className="navbar-nav ms-auto align-items-lg-center">
            <Link
              to="/"
              className={`nav-link ${
                location.pathname === '/'
                  ? 'active'
                  : ''
              }`}
            >
              HOME
            </Link>

            <Link
              to="/events"
              className={`nav-link ${
                location.pathname.startsWith(
                  '/events'
                )
                  ? 'active'
                  : ''
              }`}
            >
              EVENTS
            </Link>

            <Link
              to="/register"
              className={`nav-link ${
                location.pathname ===
                '/register'
                  ? 'active'
                  : ''
              }`}
            >
              FORGE OATH
            </Link>

            <Link
              to="/register"
              className="btn eye-button rounded-pill px-4 ms-lg-3"
            >
              FORGE OATH
              <i className="bi bi-fire ms-2"></i>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

function App() {
  return (
    <div className="app">
      <div className="evil-eye-background">
        <EvilEye
          eyeColor="#18D7C4"
          intensity={1.35}
          pupilSize={0.6}
          irisWidth={0.25}
          glowIntensity={0.42}
          scale={0.8}
          noiseScale={1}
          pupilFollow={0.4}
          flameSpeed={0.5}
          backgroundColor="#031817"
        />
      </div>

      <div className="background-shade"></div>

      <Navbar />

      <main>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/events"
            element={<Events />}
          />

          <Route
            path="/events/:id"
            element={<EventDetails />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/confirmation"
            element={<Confirmation />}
          />
        </Routes>
      </main>

      <footer className="event-footer">
        <div className="container py-5">
          <div className="row g-4 align-items-center">
            <div className="col-md-7">
              <div className="footer-brand">
                <span className="brand-eye">
                  <i className="bi bi-eye"></i>
                </span>

                EVENT
                <strong>
                  HUB
                </strong>
              </div>

              <p className="footer-description">
                Discover events. Connect with people.
                Experience something different.
              </p>
            </div>

            <div className="col-md-5">
              <div className="footer-links">
                <Link to="/">
                  Home
                </Link>

                <Link to="/events">
                  Events
                </Link>

                <Link to="/register">
                  Forge Oath
                </Link>
              </div>
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-bottom">
            © 2026 EventHub
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
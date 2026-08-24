import { useEffect } from 'react'
import {
  Link,
  useLocation,
  useNavigate
} from 'react-router-dom'

function Confirmation() {
  const location =
    useLocation()

  const navigate =
    useNavigate()

  const registration =
    location.state

  useEffect(() => {
    if (
      !registration?.submitted
    ) {
      navigate(
        '/register',
        {
          replace: true
        }
      )
    }
  }, [
    registration,
    navigate
  ])

  if (
    !registration?.submitted
  ) {
    return null
  }

  return (
    <section className="confirmation-section">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="confirmation-card text-center">
              <div className="confirmation-eye">
                <div className="confirmation-ring ring-one"></div>

                <div className="confirmation-ring ring-two"></div>

                <div className="confirmation-core">
                  <i className="bi bi-check-lg"></i>
                </div>
              </div>

              <div className="section-kicker mt-5">
                REGISTRATION VERIFIED
              </div>

              <h1>
                YOU ARE
                <span>
                  CONFIRMED.
                </span>
              </h1>

              <p className="confirmation-message">
                Welcome,
                <strong>
                  {' '}
                  {registration.name}
                </strong>
                .
                <br />
                Your registration for
                <strong>
                  {' '}
                  {registration.event}
                </strong>{' '}
                has been successfully completed.
              </p>

              <div className="confirmation-status">
                <span>
                  STATUS
                </span>

                <strong>
                  CONFIRMED
                </strong>
              </div>

              <div className="confirmation-actions">
                <Link
                  to="/events"
                  className="btn eye-button btn-lg rounded-pill px-5"
                >
                  BROWSE RELICS
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

                <Link
                  to="/"
                  className="btn dark-button btn-lg rounded-pill px-5"
                >
                  RETURN HOME
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Confirmation
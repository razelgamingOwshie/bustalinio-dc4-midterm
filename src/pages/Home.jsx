import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <section className="home-section">
        <div className="container">
          <div className="row min-vh-100 align-items-center">
            <div className="col-lg-12">
              <div className="home-content mx-auto">
                <div className="signal-badge">
                  <span></span>
                  NETWORK ONLINE
                </div>

                <div className="home-kicker">
                  EVENT DISCOVERY SYSTEM
                </div>

                <h1 className="home-title">
                  SEE WHAT'S
                  <span>
                    WAITING
                  </span>
                  FOR YOU.
                </h1>

                <p className="home-description">
                  Step into EventHub and discover
                  technology events, community
                  activities, competitions, and
                  experiences happening around you.
                </p>

                <div className="home-buttons">
                  <Link
                    to="/events"
                    className="btn eye-button btn-lg rounded-pill px-5"
                  >
                    EXPLORE RELICS
                    <i className="bi bi-fire ms-2"></i>
                  </Link>

                  <Link
                    to="/register"
                    className="btn dark-button btn-lg rounded-pill px-5"
                  >
                    FORGE OATH
                  </Link>
                </div>

                <div className="home-metrics row g-3 mt-5">
                  <div className="col-4">
                    <strong>
                      03+
                    </strong>

                    <span>
                      EVENTS
                    </span>
                  </div>

                  <div className="col-4">
                    <strong>
                      100%
                    </strong>

                    <span>
                      FREE
                    </span>
                  </div>

                  <div className="col-4">
                    <strong>
                      24/7
                    </strong>

                    <span>
                      ACCESS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container py-5">
          <div className="text-center mb-5">
            <div className="section-kicker">
              EVENTHUB SYSTEM
            </div>

            <h2 className="section-heading">
              SUMMON.
              <span>
                BOND.
              </span>
              EXPERIENCE.
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-number">
                  01
                </div>

                <div className="feature-icon">
                  <i className="bi bi-fire"></i>
                </div>

                <h3>
                  SUMMON
                </h3>

                <p>
                  Browse upcoming events and find
                  experiences that match your interests.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-number">
                  02
                </div>

                <div className="feature-icon">
                  <i className="bi bi-heart"></i>
                </div>

                <h3>
                  BOND
                </h3>

                <p>
                  Meet students and communities while
                  participating in meaningful activities.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="feature-card h-100">
                <div className="feature-number">
                  03
                </div>

                <div className="feature-icon">
                  <i className="bi bi-stars"></i>
                </div>

                <h3>
                  EXPERIENCE
                </h3>

                <p>
                  Register quickly and turn your plans
                  into memorable experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
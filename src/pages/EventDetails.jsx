import {
  Link,
  useParams
} from 'react-router-dom'

const events = [
  {
    id: 1,
    title: 'Web Dev Night',
    category: 'TECHNOLOGY',
    date: 'September 5, 2026',
    time: '6:00 PM',
    location: 'Computer Laboratory',
    icon: 'bi-fire',
    description:
      'An immersive night focused on web development, coding, creative projects, and modern development tools.'
  },
  {
    id: 2,
    title: 'IT Tech Talk',
    category: 'EDUCATION',
    date: 'September 12, 2026',
    time: '2:00 PM',
    location: 'Audio Visual Room',
    icon: 'bi-book',
    description:
      'Discover current technology trends, career opportunities, artificial intelligence, cybersecurity, and the future of IT.'
  },
  {
    id: 3,
    title: 'Gaming Tournament',
    category: 'GAMING',
    date: 'September 20, 2026',
    time: '10:00 AM',
    location: 'Student Activity Center',
    icon: 'bi-trophy',
    description:
      'Compete against fellow students in a friendly gaming tournament and experience an exciting day of competition.'
  }
]

function EventDetails() {
  const { id } =
    useParams()

  const event =
    events.find(
      (item) =>
        item.id ===
        Number(id)
    )

  if (!event) {
    return (
      <section className="details-section">
        <div className="container text-center py-5">
          <div className="not-found-icon">
            <i className="bi bi-eye-slash"></i>
          </div>

          <h1>
            EVENT NOT FOUND
          </h1>

          <p>
            The requested event does not exist.
          </p>

          <Link
            to="/events"
            className="btn eye-button rounded-pill px-5 mt-3"
          >
            RETURN TO RELICS
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="details-section">
      <div className="container py-5">
        <Link
          to="/events"
          className="details-back"
        >
          <i className="bi bi-arrow-left me-2"></i>
          BACK TO EVENTS
        </Link>

        <div className="details-card mt-4">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <div className="details-visual">
                <div className="visual-ring ring-a"></div>

                <div className="visual-ring ring-b"></div>

                <div className="visual-icon">
                  <i
                    className={`bi ${event.icon}`}
                  ></i>
                </div>

                <span>
                  EVENT 0{event.id}
                </span>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="event-tag mb-3">
                {event.category}
              </div>

              <h1 className="details-title">
                {event.title}
              </h1>

              <p className="details-description">
                {event.description}
              </p>

              <div className="details-grid">
                <div>
                  <i className="bi bi-calendar3"></i>

                  <small>
                    DATE
                  </small>

                  <strong>
                    {event.date}
                  </strong>
                </div>

                <div>
                  <i className="bi bi-clock"></i>

                  <small>
                    TIME
                  </small>

                  <strong>
                    {event.time}
                  </strong>
                </div>

                <div>
                  <i className="bi bi-geo-alt"></i>

                  <small>
                    LOCATION
                  </small>

                  <strong>
                    {event.location}
                  </strong>
                </div>
              </div>

              <div className="details-actions">
                <Link
                  to="/register"
                  className="btn eye-button btn-lg rounded-pill px-5"
                >
                  FORGE OATH
                  <i className="bi bi-fire ms-2"></i>
                </Link>

                <Link
                  to="/events"
                  className="btn dark-button btn-lg rounded-pill px-4"
                >
                  ALL EVENTS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EventDetails
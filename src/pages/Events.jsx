import { Link } from 'react-router-dom'

const events = [
  {
    id: 1,
    title: 'Web Dev Night',
    date: 'SEP 05',
    year: '2026',
    time: '06:00 PM',
    location: 'Computer Laboratory',
    category: 'TECH',
    icon: 'bi-fire',
    description:
      'A night dedicated to web development, coding, creative projects, and modern technology.'
  },
  {
    id: 2,
    title: 'IT Tech Talk',
    date: 'SEP 12',
    year: '2026',
    time: '02:00 PM',
    location: 'Audio Visual Room',
    category: 'EDUCATION',
    icon: 'bi-book',
    description:
      'Explore technology trends, IT careers, artificial intelligence, cybersecurity, and more.'
  },
  {
    id: 3,
    title: 'Gaming Tournament',
    date: 'SEP 20',
    year: '2026',
    time: '10:00 AM',
    location: 'Student Activity Center',
    category: 'GAMING',
    icon: 'bi-trophy',
    description:
      'Compete with fellow students in an exciting gaming tournament built for friendly competition.'
  }
]

function Events() {
  return (
    <section className="events-section">
      <div className="container py-5">
        <div className="events-heading text-center">
          <div className="section-kicker">
            EVENT DATABASE
          </div>

          <h1>
            WHAT WILL YOU
            <span>
              CLAIM?
            </span>
          </h1>

          <p>
            Select an event to inspect its details
            and secure your place.
          </p>
        </div>

        <div className="row g-4 mt-4">
          {events.map(
            (event) => (
              <div
                className="col-lg-4"
                key={event.id}
              >
                <div className="event-card h-100">
                  <div className="event-card-top">
                    <div className="event-icon">
                      <i
                        className={`bi ${event.icon}`}
                      ></i>
                    </div>

                    <span className="event-tag">
                      {event.category}
                    </span>
                  </div>

                  <div className="event-date">
                    <strong>
                      {event.date}
                    </strong>

                    <small>
                      {event.year}
                    </small>
                  </div>

                  <h2>
                    {event.title}
                  </h2>

                  <p>
                    {event.description}
                  </p>

                  <div className="event-divider"></div>

                  <div className="event-info">
                    <div>
                      <i className="bi bi-clock"></i>
                      {event.time}
                    </div>

                    <div>
                      <i className="bi bi-geo-alt"></i>
                      {event.location}
                    </div>
                  </div>

                  <Link
                    to={`/events/${event.id}`}
                    className="btn event-outline-button rounded-pill w-100 mt-4"
                  >
                    CLAIM DETAILS
                    <i className="bi bi-fire ms-2"></i>
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default Events
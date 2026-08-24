import { useState } from 'react'
import {
  Link,
  useNavigate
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

function Register() {
  const navigate =
    useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventId: ''
  })

  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({
      ...prev,
      [name]: true
    }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name =
        'Name is required'
    }

    if (!formData.email) {
      newErrors.email =
        'Email is required'
    } else if (!formData.email.includes('@')) {
      newErrors.email =
        'Email must contain "@"'
    }

    if (!formData.eventId) {
      newErrors.eventId =
        'Please select an event'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = validate()

    setTouched({
      name: true,
      email: true,
      eventId: true
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})

    const selectedEvent =
      events.find(
        (item) =>
          item.id ===
          Number(formData.eventId)
      )

    navigate('/confirmation', {
      state: {
        name: formData.name,
        event: selectedEvent.title,
        submitted: true
      }
    })
  }

  return (
    <section className="register-section">
      <div className="container py-5">
        <div className="register-heading text-center">
          <div className="section-kicker">
            FORGE YOUR REGISTRATION
          </div>

          <h1>
            BIND YOUR
            <span>
              FATE
            </span>
          </h1>

          <p>
            Mark thy name upon the ancient
            parchment and choose thy destiny.
          </p>
        </div>

        <div className="register-card mt-4">
          <div className="row g-0">
            <div className="col-lg-7">
              <div className="register-form">
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label
                      htmlFor="name"
                      className="form-label"
                    >
                      Name
                    </label>

                    <div className="eye-input">
                      <i className="bi bi-person-badge"></i>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Thy name..."
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </div>

                    {touched.name && errors.name && (
                      <div className="input-error">
                        {errors.name}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="email"
                      className="form-label"
                    >
                      Sigil (Email)
                    </label>

                    <div className="eye-input">
                      <i className="bi bi-scroll"></i>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="mark@theair.net"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </div>

                    {touched.email && errors.email && (
                      <div className="input-error">
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="eventId"
                      className="form-label"
                    >
                      Choose Thy Destiny
                    </label>

                    <div className="eye-input">
                      <i className="bi bi-book"></i>
                      <select
                        id="eventId"
                        name="eventId"
                        value={formData.eventId}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      >
                        <option value="">
                          Select a fated event...
                        </option>
                        {events.map((event) => (
                          <option
                            key={event.id}
                            value={event.id}
                          >
                            {event.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {touched.eventId &&
                      errors.eventId && (
                        <div className="input-error">
                          {errors.eventId}
                        </div>
                      )}
                  </div>

                  <Link
                    to="/events"
                    className="btn dark-button btn-lg rounded-pill px-5 mt-3 me-2"
                  >
                    BROWSE RELICS
                    <i className="bi bi-eye ms-2"></i>
                  </Link>

                  <button
                    type="submit"
                    className="btn eye-button btn-lg rounded-pill px-5 mt-3"
                  >
                    FORGE OATH
                    <i className="bi bi-fire ms-2"></i>
                  </button>
                </form>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="register-info h-100 text-center text-lg-start">
                <div className="register-symbol">
                  <i className="bi bi-shield-shade"></i>
                </div>

                <h2>
                  THE DRAGON'S
                  <span>
                    COVENANT
                  </span>
                </h2>

                <p>
                  Speak thy name, brandish thy
                  sigil, and claim thy place among
                  the chosen. All rites must be
                  fulfilled.
                </p>

                <div className="register-benefits">
                  <div>
                    <i className="bi bi-shield-check"></i>
                    Instant sigil
                  </div>

                  <div>
                    <i className="bi bi-book"></i>
                    No dark spells
                  </div>

                  <div>
                    <i className="bi bi-trophy"></i>
                    Secure thy slot
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Register

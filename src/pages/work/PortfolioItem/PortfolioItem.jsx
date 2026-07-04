import React from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { projectsData } from '../../../components/work/Data'
import './PortfolioItem.css'

const PortfolioItem = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const item = projectsData.find((project) => project.slug === slug)
  const fromPortfolio = location.state?.fromPortfolio

  const handleBack = () => {
    if (fromPortfolio) {
      navigate(-1)
      return
    }

    navigate('/#portfolio', { replace: true })
  }

  if (!item) {
    return <Navigate to="/#portfolio" replace />
  }

  return (
    <section className="portfolio-item section">
      <div className="portfolio-item__container container">
        <button type="button" onClick={handleBack} className="portfolio-item__back">
          Back to Portfolio
        </button>

        <div className="portfolio-item__hero">
          <img src={item.image} alt={item.title} className="portfolio-item__image" />

          <div className="portfolio-item__content">
            <span className="portfolio-item__category">{item.category}</span>
            <h1 className="portfolio-item__title">{item.title}</h1>
            <h2 className="portfolio-item__company">{item.company}</h2>

            {item.period && <p className="portfolio-item__period">{item.period}</p>}

            {item.summary && <p className="portfolio-item__summary">{item.summary}</p>}

            {item.highlights?.length > 0 && (
              <ul className="portfolio-item__highlights">
                {item.highlights.map((highlight, index) => (
                  <li key={index} className="portfolio-item__highlight">
                    {highlight}
                  </li>
                ))}
              </ul>
            )}

            {item.links?.length > 0 && (
              <div className="portfolio-item__links">
                {item.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="portfolio-item__link"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            <div className="portfolio-item__meta">
              <span className="portfolio-item__meta-label">Route</span>
              <span className="portfolio-item__meta-value">{item.link}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PortfolioItem
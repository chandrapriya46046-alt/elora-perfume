import { useState } from 'react';
import { FOOTER_BOUTIQUES, NAV_LINKS } from '../data/eloraData';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo">ELORA</span>
            <p className="footer__tagline">
              Maison de Haute Parfumerie. Distilled in Grasse, presented in Paris.
            </p>

            <form className="footer__form" onSubmit={handleSubmit}>
              <label htmlFor="elora-dispatch" className="footer__form-label">
                Private Atelier Dispatch
              </label>
              <div className="footer__input-group">
                <input
                  id="elora-dispatch"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for harvest notes"
                />
                <button type="submit">Join</button>
              </div>
              {subscribed && (
                <span className="footer__confirm">
                  Welcome to the private circle of Maison ELORA.
                </span>
              )}
            </form>
          </div>

          <div className="footer__cols">
            <div>
              <h3 className="footer__col-title">Navigation</h3>
              <ul className="footer__list">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer__col-title">Flagship Salons</h3>
              <ul className="footer__boutiques">
                {FOOTER_BOUTIQUES.map((b) => (
                  <li key={b.city}>
                    <strong>{b.city}</strong>
                    <span>{b.address}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__watermark" aria-hidden="true">
          ELORA
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Maison ELORA Paris. All rights reserved.</span>
          <div className="footer__legal">
            <a href="#details">Craftsmanship Charter</a>
            <a href="#shop">Concierge Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

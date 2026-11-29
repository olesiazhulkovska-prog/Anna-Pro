import { Link } from "@tanstack/react-router";
import { contacts, siteLabels, states } from "@/lib/site-data";
import { logoUrl } from "@/lib/site-images";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={logoUrl} alt="Анна Саєнко" />
          <p>{siteLabels.footerBio}</p>
        </div>
        <div className="footer-column">
          <h2>Що з тобою зараз?</h2>
          {states.map((state) => (
            <Link to={state.to} key={state.to}>
              {state.name}
            </Link>
          ))}
          <Link to="/dlya-fakhivtsiv">{siteLabels.experts}</Link>
        </div>
        <div className="footer-column">
          <h2>Контакти</h2>
          <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
          <a href={contacts.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={contacts.telegram} target="_blank" rel="noreferrer">
            Telegram
          </a>
        </div>
        <div className="footer-column">
          <h2>Документи</h2>
          <a href={contacts.offer} target="_blank" rel="noreferrer">
            Договір публічної оферти
          </a>
          <Link to="/privacy">Політика конфіденційності</Link>
        </div>
      </div>
      <div className="footer-legal">
        <p>© {new Date().getFullYear()} Анна Саєнко</p>
        <p>ФОП Саєнко Анна Анатоліївна · ЄДРПОУ 3212518802</p>
      </div>
    </footer>
  );
}

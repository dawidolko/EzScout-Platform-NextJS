import type { Content } from './content';
import SupportLinks from './support/SupportLinks';

export function SiteFooter({ t }: { t: Content }) {
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-row">
          <div className="foot-brand">
            <p className="wordmark">EzScout</p>
            <p>{t.footer.text}</p>
          </div>

          <div>
            <h2>{t.footer.site}</h2>
            <ul>
              <li><a href="#packages">{t.nav.packages}</a></li>
              <li><a href="#how-we-work">{t.nav.how}</a></li>
              <li><a href="#results">{t.nav.results}</a></li>
              <li><a href="#faq">{t.nav.faq}</a></li>
            </ul>
          </div>

          <div>
            <h2>{t.footer.contact}</h2>
            <ul>
              <li><a href="mailto:kontakt@ezscout.dawidolko.pl">kontakt@ezscout.dawidolko.pl</a></li>
              <li>{t.footer.hours}</li>
              <li>{t.footer.city}</li>
            </ul>
          </div>
        </div>

        <div className="foot-support">
          <SupportLinks text={t.support} />
        </div>

        <div className="foot-base">
          <p>© {year} {t.footer.rights}</p>
          <p>
            {t.footer.author} <a href="https://dawidolko.pl">dawidolko.pl</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

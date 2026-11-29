import { publishedApps, sectionEyebrow, socialLinks } from '../content/site';
import { skyboundImages, zipitImages } from '../content/projects';
import { Arrow } from '../components/Links';
import { HandNote } from '../components/Paper';

/* Na App Store: faixa bordô e fileira de celulares (referência 2, "social media"). */
function AppStore() {
  const shots = [zipitImages.store[0], skyboundImages.store[1], zipitImages.store[2], skyboundImages.store[3]];
  return (
    <section className="appstore" aria-labelledby="appstore-title">
      <div className="appstore__band surface-oxblood">
        <h2 id="appstore-title" className="appstore__title">
          na App Store
        </h2>
      </div>
      <div className="container--wide appstore__shots" data-reveal>
        {shots.map((img, i) => (
          <img key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" style={{ ['--rotate' as string]: `${[-5, 3, -2, 5][i]}deg` }} />
        ))}
      </div>
      <div className="container--wide appstore__foot">
        <p>Dois apps publicados por mim, gratuitos, para baixar e testar.</p>
        <ul className="appstore__links">
          {publishedApps.map((app) => (
            <li key={app.href}>
              <a href={app.href} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
                <span>{app.label}</span>
                <Arrow direction="up-right" />
                <span className="visually-hidden"> (abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <>
      <AppStore />
      <section id="contato" className="contact surface-screen" aria-labelledby="contact-title">
        <div className="container--wide contact__grid">
          <div data-reveal>
            <p className="eyebrow">{sectionEyebrow('contato')}</p>
            <h2 id="contact-title" className="contact__title">
              obrigada por ler até aqui.
            </h2>
            <p className="contact__text">
              Se quiser conversar sobre produto, design ou código — ou sobre algum dos projetos daqui —, é por aqui que você me encontra.
            </p>
          </div>
          <ul className="contact__links" aria-label="Onde me encontrar" data-reveal>
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="contact__link">
                  <span className="contact__link-label">{link.label}</span>
                  <span className="contact__link-url">{link.href.replace('https://', '').replace('www.', '').replace(/\/$/, '')}</span>
                  <Arrow direction="up-right" />
                  <span className="visually-hidden"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
          <HandNote className="contact__sign" rotate={-4}>
            — Lana
          </HandNote>
        </div>
      </section>
    </>
  );
}

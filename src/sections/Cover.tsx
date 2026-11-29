import { person, socialLinks } from '../content/site';
import { projects, zipitImages } from '../content/projects';
import { stats, vt } from '../content/visuals';
import { ProjectAvatar } from '../components/Avatar';
import { Arrow } from '../components/Links';
import { Link, caseHref, homeHref } from '../lib/router';

/*
 * Abertura em forma de PERFIL (referência 1): cartão com avatar, bio e
 * contadores reais; frase grande em minúsculas ao lado; e uma fileira de
 * destaques — os cases — que abrem como stories.
 */
export function Cover() {
  return (
    <section id="inicio" className="profile surface-screen" aria-labelledby="cover-title">
      <img className="profile__backdrop" src={zipitImages.v1.src} alt="" width={zipitImages.v1.width} height={zipitImages.v1.height} />

      <div className="container--wide profile__grid">
        <div className="profile__card">
          <div className="profile__id">
            <span className="profile__avatar" aria-hidden="true">
              aq
            </span>
            <div>
              <p className="profile__name">@alanaqroz</p>
              <p className="profile__handle">{person.based}</p>
            </div>
          </div>

          <dl className="profile__stats">
            <div>
              <dt>cases</dt>
              <dd>{stats.cases}</dd>
            </div>
            <div>
              <dt>na App Store</dt>
              <dd>{stats.appStore}</dd>
            </div>
            <div>
              <dt>em equipe</dt>
              <dd>{stats.team}</dd>
            </div>
          </dl>

          <p className="profile__bio">{person.intro}</p>
          <p className="profile__disciplines">{person.disciplines.join(' · ')}</p>

          <div className="profile__actions">
            <Link href={homeHref('trabalhos')} className="btn btn--solid">
              <span>ver os cases</span>
              <Arrow direction="down" />
            </Link>
            {socialLinks.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                <span>{l.label}</span>
                <span className="visually-hidden"> (abre em nova aba)</span>
              </a>
            ))}
          </div>
        </div>

        <div className="profile__statement">
          <h1 id="cover-title" className="profile__headline" tabIndex={-1}>
            {person.name}
          </h1>
          <p className="profile__role">{person.role}</p>
          <p className="profile__aside">
            Sou a Lana. Saí de Marabá, no Pará, aos 17 anos para estudar em Curitiba — e desde então venho aprendendo construindo.
          </p>
        </div>
      </div>

      <nav className="container--wide highlights" aria-label="Destaques: abra um case">
        <p className="highlights__label">destaques</p>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={caseHref(p.slug)} className="highlight">
                <span className="highlight__ring" style={{ viewTransitionName: vt(p.slug, 'icon') }}>
                  <ProjectAvatar slug={p.slug} size={76} />
                </span>
                <span className="highlight__name">{p.title}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={homeHref('sobre')} className="highlight">
              <span className="highlight__ring highlight__ring--me">
                <span className="highlight__me" aria-hidden="true">
                  aq
                </span>
              </span>
              <span className="highlight__name">sobre mim</span>
            </Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}

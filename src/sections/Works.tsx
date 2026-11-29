import type { ReactNode } from 'react';
import { aurisImages, projects, skyboundImages, zipitImages } from '../content/projects';
import { sectionEyebrow } from '../content/site';
import type { Project } from '../content/types';
import { crew, vt, lowerFirst } from '../content/visuals';
import { ProjectAvatar } from '../components/Avatar';
import { Arrow } from '../components/Links';
import { DeviceFrame } from '../components/Paper';
import { Link, caseHref } from '../lib/router';

/*
 * Cases em forma de FEED. Todo post tem a mesma moldura — conta, conteúdo,
 * rodapé — mas o conteúdo de cada um vem de uma parte diferente das
 * referências: foto com manchete, celulares na faixa bordô, quarto de
 * círculo com retícula, mural de notas.
 */

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

function Post({ project, tone, children }: { project: Project; tone: 'screen' | 'paper' | 'oxblood'; children: ReactNode }) {
  const surface = tone === 'screen' ? 'surface-screen' : tone === 'oxblood' ? 'surface-oxblood' : '';
  const store = project.links.find((l) => l.href.includes('apps.apple.com'));
  return (
    <article id={`projeto-${project.slug}`} className={`post post--${project.slug} ${surface}`} aria-labelledby={`post-${project.slug}`}>
      <header className="post__bar">
        <ProjectAvatar slug={project.slug} size={44} ring />
        <div>
          <h3 id={`post-${project.slug}`} className="post__name">
            {project.title}
          </h3>
          <p className="post__meta">
            {project.category.toLowerCase()} · {project.year}
          </p>
        </div>
        <span className="post__status">{lowerFirst(project.status)}</span>
      </header>

      <div className="post__body">{children}</div>

      <footer className="post__foot">
        <p className="post__crew">{crew[project.slug]}</p>
        <div className="post__actions">
          {store && (
            <a href={store.href} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
              <span>App Store</span>
              <Arrow direction="up-right" />
              <span className="visually-hidden"> (abre em nova aba)</span>
            </a>
          )}
          <Link href={caseHref(project.slug)} className="btn btn--solid">
            <span>abrir case</span>
            <span className="visually-hidden"> de {project.title}</span>
            <Arrow />
          </Link>
        </div>
      </footer>
    </article>
  );
}

/* Auris — foto grande com a manchete por cima (referência 1, painel do topo) */
function Auris() {
  const p = bySlug('auris');
  return (
    <Post project={p} tone="screen">
      <div className="still">
        <img className="still__img" src={aurisImages.bento.src} alt={aurisImages.bento.alt} width={aurisImages.bento.width} height={aurisImages.bento.height} loading="lazy" style={{ viewTransitionName: vt(p.slug, 'lead') }} />
        <div className="still__text">
          <p className="still__headline">{lowerFirst(p.headline)}</p>
          <p className="still__sub">{p.summary}</p>
        </div>
      </div>
    </Post>
  );
}

/* Zip It — fileira de celulares sobre a faixa bordô (referência 2, "social media") */
function ZipIt() {
  const p = bySlug('zip-it');
  return (
    <Post project={p} tone="paper">
      <div className="lineup">
        <div className="lineup__text">
          <p className="lineup__headline">{lowerFirst(p.headline)}</p>
          <p className="lineup__sub">{p.summary}</p>
        </div>
        <div className="lineup__stage">
          <div className="lineup__band" aria-hidden="true" />
          <div className="lineup__phones">
            <span className="lineup__lead" style={{ viewTransitionName: vt(p.slug, 'lead') }}>
              <DeviceFrame image={zipitImages.listScreen} rotate={-4} />
            </span>
            {zipitImages.v2.slice(0, 3).map((img, i) => (
              <DeviceFrame key={img.src} image={img} rotate={[5, -2, 6][i]} />
            ))}
          </div>
        </div>
      </div>
    </Post>
  );
}

/* Sky Bound — quarto de círculo com retícula e dois quadros, um deles desfocado com "+ telas" (referência 1) */
function SkyBound() {
  const p = bySlug('sky-bound');
  const more = p.chapters.reduce((n, c) => n + (c.images?.length ?? 0), 0);
  return (
    <Post project={p} tone="screen">
      <div className="arc">
        <div className="arc__text">
          <p className="arc__headline">{lowerFirst(p.headline)}</p>
          <p className="arc__sub">{p.summary}</p>
          <div className="arc__tiles">
            <img src={skyboundImages.store[1].src} alt={skyboundImages.store[1].alt} width={640} height={1385} loading="lazy" />
            <Link href={caseHref(p.slug)} className="arc__more" aria-label={`Ver mais ${more} imagens no case do ${p.title}`}>
              <img src={skyboundImages.store[3].src} alt="" width={640} height={1385} loading="lazy" />
              <span>{more}+</span>
            </Link>
          </div>
        </div>
        <div className="arc__visual">
          <div className="arc__dots" aria-hidden="true" />
          <div className="arc__mask" style={{ viewTransitionName: vt(p.slug, 'lead') }}>
            <img src={skyboundImages.idvV2.src} alt={skyboundImages.idvV2.alt} width={skyboundImages.idvV2.width} height={skyboundImages.idvV2.height} loading="lazy" />
          </div>
        </div>
      </div>
    </Post>
  );
}

/* AEGIS — mural bordô com notas de papel (referência 2, "skills") */
function Aegis() {
  const p = bySlug('aegis');
  const mine = p.chapters.find((c) => c.id === 'participacao')?.list?.slice(0, 4) ?? [];
  return (
    <Post project={p} tone="oxblood">
      <div className="pinboard">
        <div className="pinboard__note pinboard__note--main">
          <span className="tape" aria-hidden="true" />
          <p className="pinboard__title" style={{ viewTransitionName: vt(p.slug, 'lead') }}>
            AEGIS
          </p>
          <p className="pinboard__headline">{lowerFirst(p.headline)}</p>
          <p className="pinboard__text">{p.summary}</p>
        </div>
        <div className="pinboard__note pinboard__note--b">
          <p className="pinboard__label">minha parte</p>
          <ul>
            {mine.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
        <div className="pinboard__note pinboard__note--c">
          <p className="pinboard__label">quando a regra muda</p>
          <ul>
            <li>calcula o impacto</li>
            <li>invalida só o que foi afetado</li>
            <li>refaz só o necessário</li>
          </ul>
        </div>
      </div>
    </Post>
  );
}

export function Works() {
  return (
    <section id="trabalhos" className="feed" aria-labelledby="works-title">
      <div className="container--wide feed__head">
        <p className="eyebrow">{sectionEyebrow('trabalhos')}</p>
        <h2 id="works-title" className="feed__title">
          o que eu já construí <em>— e como</em>
        </h2>
        <p className="feed__intro">
          Quatro cases, quatro formatos: um app individual feito em uma semana, um app de viagem feito em dupla, um projeto de acessibilidade em equipe e um hackathon. Cada um abre como uma sequência de stories.
        </p>
      </div>
      <div className="container--wide feed__list">
        <Auris />
        <ZipIt />
        <SkyBound />
        <Aegis />
      </div>
    </section>
  );
}

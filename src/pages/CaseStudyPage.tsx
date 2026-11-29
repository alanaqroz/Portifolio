import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { aurisImages, projects, skyboundImages, zipitImages } from '../content/projects';
import type { CaseChapter, Project, ProjectImage } from '../content/types';
import { crew, fillerVisuals, projectIcon, projectLead, vt, lowerFirst } from '../content/visuals';
import { ProjectAvatar } from '../components/Avatar';
import { Arrow } from '../components/Links';
import { DeviceFrame, EditorNote } from '../components/Paper';
import { ChapterFigure } from '../components/Figures';
import { Link, caseHref, homeHref } from '../lib/router';

/*
 * Estudo de caso em três partes:
 * 1. Abertura em TELA: o cartão do projeto (ticket com picote) e a manchete.
 * 2. Folha de contato (referência 2): os capítulos como fotogramas de um filme.
 * 3. Stories (referência 1): um capítulo por vez, com barras de progresso,
 *    setas, teclado e deslize no celular. No último, o botão leva ao próximo case.
 */

/* ——— Abertura ——— */

function CaseLead({ project }: { project: Project }) {
  const name = vt(project.slug, 'lead');
  switch (project.slug) {
    case 'auris':
      return <img className="case-lead case-lead--wide" src={aurisImages.bento.src} alt={aurisImages.bento.alt} width={aurisImages.bento.width} height={aurisImages.bento.height} style={{ viewTransitionName: name }} />;
    case 'zip-it':
      return (
        <span className="case-lead case-lead--device" style={{ viewTransitionName: name }}>
          <DeviceFrame image={zipitImages.listScreen} rotate={-4} loading="eager" />
        </span>
      );
    case 'sky-bound':
      return (
        <span className="case-lead case-lead--arc" style={{ viewTransitionName: name }}>
          <img src={skyboundImages.idvV2.src} alt={skyboundImages.idvV2.alt} width={skyboundImages.idvV2.width} height={skyboundImages.idvV2.height} />
        </span>
      );
    default:
      return (
        <p className="case-lead case-lead--word" style={{ viewTransitionName: name }} aria-hidden="true">
          {project.title}
        </p>
      );
  }
}

function CaseCover({ project }: { project: Project }) {
  const rows = [
    { label: 'ano', value: project.year ?? '—' },
    { label: 'formato', value: project.format },
    { label: 'meu papel', value: project.role },
    { label: 'plataforma', value: project.platform },
    { label: 'status', value: project.status },
  ];
  const backdrop = projectLead[project.slug] ?? projectIcon[project.slug];
  return (
    <header className="case-cover surface-screen">
      {backdrop && <img className="case-cover__backdrop" src={backdrop.src} alt="" width={backdrop.width} height={backdrop.height} />}
      <div className="container--wide case-cover__grid">
        <Link href={homeHref('trabalhos')} className="case-cover__back">
          <Arrow direction="left" /> todos os cases
        </Link>

        <div className="case-card">
          <div className="case-card__top">
            <span className="case-card__icon" style={{ viewTransitionName: vt(project.slug, 'icon') }}>
              <ProjectAvatar slug={project.slug} size={64} />
            </span>
            <div>
              <p className="case-card__kicker">{project.category.toLowerCase()}</p>
              <h1 id="case-title" className="case-card__title" tabIndex={-1}>
                {project.title}
              </h1>
            </div>
          </div>
          <dl className="case-card__rows">
            {rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
          <div className="case-card__stub">
            <p className="case-card__crew">{crew[project.slug]}</p>
            <ul className="case-card__stack" aria-label="Tecnologias">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            {project.stackNote && <p className="case-card__note">{project.stackNote}</p>}
            {project.links.length > 0 && (
              <div className="case-card__links">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                    <span>{l.label}</span>
                    <Arrow direction="up-right" />
                    <span className="visually-hidden"> (abre em nova aba)</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="case-cover__statement">
          <p className="case-cover__headline">{lowerFirst(project.headline)}</p>
          <p className="case-cover__summary">{project.summary}</p>
          <CaseLead project={project} />
        </div>
      </div>
    </header>
  );
}

/* ——— Imagem de apoio para capítulos sem imagem própria ——— */

function fillerFor(project: Project, chapter: CaseChapter): ProjectImage | null {
  const pool = fillerVisuals[project.slug] ?? [];
  if (!pool.length) return null;
  const bare = project.chapters.filter((c) => !c.images?.length);
  const i = bare.findIndex((c) => c.id === chapter.id);
  return i < 0 ? null : pool[i % pool.length];
}

/* ——— Fotograma de um capítulo (folha de contato) ——— */

function ChapterFrame({ project, chapter }: { project: Project; chapter: CaseChapter }) {
  const img = chapter.images?.[0] ?? fillerFor(project, chapter);
  if (img) return <img src={img.src} alt="" width={img.width} height={img.height} loading="lazy" />;
  return (
    <span className="frame-glyph" aria-hidden="true">
      {chapter.code ? '{ }' : lowerFirst(chapter.label)}
    </span>
  );
}

/* ——— Conteúdo de um story ——— */

function CodeBlock({ code }: { code: NonNullable<CaseChapter['code']> }) {
  return (
    <figure className="story-code">
      <pre tabIndex={0} aria-label="Trecho de código em Swift">
        <code>{code.snippet}</code>
      </pre>
      <figcaption>{code.caption}</figcaption>
    </figure>
  );
}

function StoryMedia({ chapter, project }: { chapter: CaseChapter; project: Project }) {
  if (chapter.images?.length) {
    return (
      <div className={`story-media story-media--${Math.min(chapter.images.length, 4)}`}>
        {chapter.images.map((img) => (
          <figure key={img.src} className={img.width >= img.height ? 'story-media__wide' : undefined}>
            <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" />
            {img.caption && <figcaption>{img.caption}</figcaption>}
          </figure>
        ))}
      </div>
    );
  }
  if (chapter.figure) return <ChapterFigure name={chapter.figure} />;
  if (chapter.code) return <CodeBlock code={chapter.code} />;
  const filler = fillerFor(project, chapter);
  if (filler) {
    return (
      <div className="story-media story-media--1 story-media--filler">
        <figure className={filler.width >= filler.height ? 'story-media__wide' : undefined}>
          <img src={filler.src} alt={filler.alt} width={filler.width} height={filler.height} loading="lazy" />
        </figure>
      </div>
    );
  }
  // Sem nenhuma imagem (AEGIS): o nome do capítulo vira o visual, sobre retícula
  return (
    <div className="story-poster" aria-hidden="true">
      <span>{lowerFirst(chapter.label)}</span>
      <small>{project.title}</small>
    </div>
  );
}

function StoryText({ chapter }: { chapter: CaseChapter }) {
  // o código só vai para a coluna de texto quando a mídia já está ocupada
  const codeInText = Boolean(chapter.code && (chapter.images?.length || chapter.figure));
  return (
    <div className="story-text">
      <p className="story-text__label">{chapter.label.toLowerCase()}</p>
      <h2 className="story-text__title">{chapter.title}</h2>
      {chapter.body?.map((p, i) => (
        <p key={i} className="story-text__p">
          {p}
        </p>
      ))}
      {chapter.list && (
        <ul className="story-text__list">
          {chapter.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {chapter.stats && (
        <dl className="story-stats">
          {chapter.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {chapter.quote && (
        <figure className="story-quote">
          <blockquote>
            <p>{chapter.quote.text}</p>
          </blockquote>
          <figcaption>— {chapter.quote.source}</figcaption>
        </figure>
      )}
      {codeInText && chapter.code && <CodeBlock code={chapter.code} />}
      {chapter.pending && <EditorNote>{chapter.pending}</EditorNote>}
    </div>
  );
}

/* ——— Folha de contato + stories ——— */

function CaseStories({ project, next }: { project: Project; next: Project }) {
  const chapters = project.chapters;
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLElement>(null);

  const go = useCallback(
    (i: number, bringIntoView = false) => {
      const track = trackRef.current;
      if (!track) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const target = Math.max(0, Math.min(chapters.length - 1, i));
      const slide = track.children[target] as HTMLElement | undefined;
      if (!slide) return;
      track.scrollTo({ left: slide.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
      setActive(target);
      if (bringIntoView) playerRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    },
    [chapters.length],
  );

  // Atualiza o capítulo ativo quando a pessoa desliza (toque ou trackpad)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [project.slug]);

  // A faixa acompanha a altura do capítulo visível (sem vão embaixo dos curtos)
  useEffect(() => {
    const track = trackRef.current;
    const slide = track?.children[active] as HTMLElement | undefined;
    if (!track || !slide || !('ResizeObserver' in window)) return;
    const fit = () => {
      track.style.height = `${slide.offsetHeight}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(slide);
    return () => ro.disconnect();
  }, [active, project.slug]);

  // Volta ao primeiro capítulo ao trocar de case
  useEffect(() => {
    setActive(0);
    trackRef.current?.scrollTo({ left: 0 });
  }, [project.slug]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      go(active + 1);
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      go(active - 1);
      e.preventDefault();
    }
  };

  const isLast = active === chapters.length - 1;

  return (
    <>
      <section className="contact-sheet" aria-labelledby="sheet-title">
        <div className="container--wide contact-sheet__head">
          <h2 id="sheet-title" className="contact-sheet__title">
            folha de contato <em>— escolha um capítulo</em>
          </h2>
          <p className="contact-sheet__hint">{chapters.length} capítulos</p>
        </div>
        <div className="contact-sheet__film">
          <ul className="contact-sheet__frames">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button type="button" className="sheet-frame" aria-current={i === active ? 'step' : undefined} onClick={() => go(i, true)}>
                  <span className="sheet-frame__pic">
                    <ChapterFrame project={project} chapter={c} />
                  </span>
                  <span className="sheet-frame__label">{c.label.toLowerCase()}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section ref={playerRef} className="stories surface-screen" aria-label={`Capítulos do case ${project.title}`}>
        <div className="container--wide stories__top">
          <div className="stories__bars">
            {chapters.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className="stories__bar"
                data-state={i < active ? 'done' : i === active ? 'now' : 'next'}
                aria-label={`Ir para ${c.label}`}
                aria-current={i === active ? 'step' : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <div className="stories__who">
            <ProjectAvatar slug={project.slug} size={32} />
            <span className="stories__who-name">{project.title}</span>
            <span className="stories__who-chapter">{chapters[active].label.toLowerCase()}</span>
          </div>
        </div>

        <div ref={trackRef} className="stories__track" tabIndex={0} onKeyDown={onKey} aria-label="Capítulos — use as setas do teclado para trocar">
          {chapters.map((c, i) => (
            <article key={c.id} id={c.id} data-index={i} className="story" aria-roledescription="story" aria-label={`${c.label}, ${i + 1} de ${chapters.length}`}>
              <div className="container--wide story__inner">
                <StoryMedia chapter={c} project={project} />
                <StoryText chapter={c} />
              </div>
            </article>
          ))}
        </div>

        <div className="container--wide stories__controls">
          <button type="button" className="round-btn" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Capítulo anterior">
            <Arrow direction="left" />
          </button>
          <p className="stories__position" aria-live="polite">
            {chapters[active].label.toLowerCase()}
          </p>
          {isLast ? (
            <Link href={caseHref(next.slug)} className="round-btn round-btn--wide">
              <span>próximo case: {next.title}</span>
              <Arrow />
            </Link>
          ) : (
            <button type="button" className="round-btn" onClick={() => go(active + 1)} aria-label="Próximo capítulo">
              <Arrow />
            </button>
          )}
        </div>
      </section>
    </>
  );
}

/* ——— A seguir (referência 1, "up project by…") ——— */

function UpNext({ project, next }: { project: Project; next: Project }) {
  const others = projects.filter((p) => p.slug !== project.slug && p.slug !== next.slug);
  return (
    <section className="up-next" aria-labelledby="up-next-title">
      <div className="container--wide up-next__grid">
        <h2 id="up-next-title" className="up-next__title">
          a seguir
        </h2>
        <Link href={caseHref(next.slug)} className="up-card">
          <ProjectAvatar slug={next.slug} size={72} />
          <span className="up-card__text">
            <span className="up-card__kicker">próximo case · {next.category.toLowerCase()}</span>
            <span className="up-card__name">{next.title}</span>
            <span className="up-card__headline">{next.headline}</span>
          </span>
          <span className="up-card__plus" aria-hidden="true">
            +
          </span>
        </Link>
        <div className="up-next__others">
          <p className="up-next__label">ou abra outro</p>
          <ul>
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={caseHref(p.slug)} className="mini-card">
                  <ProjectAvatar slug={p.slug} size={40} />
                  <span>
                    <span className="mini-card__name">{p.title}</span>
                    <span className="mini-card__cat">{p.category.toLowerCase()}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link href={homeHref('trabalhos')} className="mini-card mini-card--home">
                <span className="mini-card__name">todos os cases</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function CaseStudyPage({ project }: { project: Project }) {
  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];
  const style = { ['--signature' as string]: project.theme.signature } as CSSProperties;
  return (
    <article className={`case case--${project.slug}`} style={style} aria-labelledby="case-title">
      <CaseCover project={project} />
      <CaseStories project={project} next={next} />
      <UpNext project={project} next={next} />
    </article>
  );
}

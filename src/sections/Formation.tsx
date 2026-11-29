import { useRef, useState, type KeyboardEvent } from 'react';
import { education, habits, sectionEyebrow, skillGroups } from '../content/site';
import { projects } from '../content/projects';
import { AvatarStack } from '../components/Avatar';
import { Link, caseHref } from '../lib/router';

/*
 * Habilidades como uma tela de app (referência 1): abas em pílula e, em cada
 * ferramenta, os ícones dos projetos onde ela foi usada — como o
 * "9 friends like". Ao lado, a formação em tickets com picote e, embaixo,
 * como eu trabalho, cada hábito com a prova.
 */

const titleOf = (slug: string) => projects.find((p) => p.slug === slug)!.title;

export function Formation() {
  const [tab, setTab] = useState(skillGroups[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);
  const current = skillGroups.find((g) => g.id === tab)!;

  // Setas do teclado trocam de aba (padrão de abas acessíveis)
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = skillGroups.findIndex((g) => g.id === tab);
    const next = skillGroups[(i + (e.key === 'ArrowRight' ? 1 : -1) + skillGroups.length) % skillGroups.length];
    setTab(next.id);
    tabsRef.current?.querySelector<HTMLButtonElement>(`#tab-${next.id}`)?.focus();
    e.preventDefault();
  };

  return (
    <section id="habilidades" className="skills" aria-labelledby="skills-title">
      <div className="container--wide skills__grid">
        <header className="skills__head">
          <p className="eyebrow">{sectionEyebrow('habilidades')}</p>
          <h2 id="skills-title" className="skills__title">
            o que eu sei fazer <em>— e onde fiz</em>
          </h2>
        </header>

        <div className="skills__app">
          <div className="skills__tabs" role="tablist" aria-label="Grupos de habilidades" ref={tabsRef} onKeyDown={onKey}>
            {skillGroups.map((g) => (
              <button
                key={g.id}
                id={`tab-${g.id}`}
                type="button"
                role="tab"
                aria-selected={g.id === tab}
                aria-controls={`panel-${g.id}`}
                tabIndex={g.id === tab ? 0 : -1}
                className="skills__tab"
                onClick={() => setTab(g.id)}
              >
                {g.title}
              </button>
            ))}
          </div>

          <div id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} className="skills__panel" key={current.id}>
            <p className="skills__caption">{current.caption}</p>
            <ul className="skill-rows">
              {current.items.map((item) => (
                <li key={item.name} className="skill-row">
                  <span className="skill-row__name">{item.name}</span>
                  {item.uses ? (
                    <span className="skill-row__uses">
                      <AvatarStack slugs={item.uses} label={`usado em ${item.uses.map(titleOf).join(', ')}`} />
                      <span className="skill-row__count">
                        {item.uses.length === 1 ? titleOf(item.uses[0]) : `${item.uses.length} projetos`}
                      </span>
                    </span>
                  ) : (
                    <span className="skill-row__count">{item.note}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="skills__side">
          <p className="skills__side-label">formação</p>
          {education.map((e) => (
            <div key={e.place} className="pass">
              <div className="pass__main">
                <p className="pass__place">{e.place}</p>
                <p className="pass__title">{e.title}</p>
                <p className="pass__detail">{e.detail}</p>
              </div>
              <div className="pass__stub">
                <span>status</span>
                <strong>{e.status.toLowerCase()}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="skills__habits">
          <h3 className="skills__habits-title">como eu trabalho</h3>
          <ul className="habit-cards">
            {habits.map((h) => {
              const project = projects.find((p) => p.slug === h.project)!;
              return (
                <li key={h.title} className="habit-card">
                  <p className="habit-card__title">{h.title}</p>
                  <p className="habit-card__proof">{h.proof}</p>
                  <Link href={caseHref(project.slug)} className="habit-card__link">
                    ver no {project.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

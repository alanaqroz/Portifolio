import type { CSSProperties } from 'react';
import { projects } from '../content/projects';
import { initials, projectIcon, vt } from '../content/visuals';

/** Avatar redondo de um projeto: o ícone do app ou as iniciais. */
export function ProjectAvatar({ slug, size = 40, ring = false, transition = false }: { slug: string; size?: number; ring?: boolean; transition?: boolean }) {
  const project = projects.find((p) => p.slug === slug)!;
  const icon = projectIcon[slug];
  const style = {
    ['--size' as string]: `${size}px`,
    viewTransitionName: transition ? vt(slug, 'icon') : undefined,
  } as CSSProperties;
  return (
    <span className={`avatar ${ring ? 'avatar--ring' : ''}`} style={style} aria-hidden="true">
      {icon ? <img src={icon.src} alt="" width={icon.width} height={icon.height} loading="lazy" /> : <span className="avatar__initials">{initials(project)}</span>}
    </span>
  );
}

/** Pilha de avatares, como o "9 friends like" da referência. */
export function AvatarStack({ slugs, size = 28, label }: { slugs: string[]; size?: number; label?: string }) {
  return (
    <span className="avatar-stack" aria-label={label} role={label ? 'img' : undefined}>
      {slugs.map((s) => (
        <ProjectAvatar key={s} slug={s} size={size} />
      ))}
    </span>
  );
}

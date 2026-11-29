import { aurisImages, projects, skyboundImages, zipitImages } from './projects';
import type { Project, ProjectImage } from './types';

/*
 * Imagens que representam cada projeto em vários lugares do site.
 * O mesmo `lead` aparece no feed e na abertura do case: é ele que "voa"
 * de uma página para a outra na transição.
 */

export const projectIcon: Record<string, ProjectImage | null> = {
  auris: aurisImages.icon,
  'zip-it': zipitImages.icon,
  'sky-bound': skyboundImages.icon,
  aegis: null,
};

export const projectLead: Record<string, ProjectImage | null> = {
  auris: aurisImages.bento,
  'zip-it': zipitImages.listScreen,
  'sky-bound': skyboundImages.idvV2,
  aegis: null,
};

/** Iniciais para quando o projeto não tem ícone (AEGIS). */
export const initials = (p: Project) => p.title.slice(0, 2).toUpperCase();

/** Nome usado na View Transitions API para ligar o feed à abertura do case. */
export const vt = (slug: string, part: 'lead' | 'icon' | 'title') => `${part}-${slug}`;

/** Quem fez: texto curto para o rodapé dos posts e a ficha. */
export const crew: Record<string, string> = {
  auris: 'feito em equipe',
  'zip-it': 'feito em dupla com a Cami',
  'sky-bound': 'projeto individual',
  aegis: 'feito em equipe de 4',
};

export const stats = {
  cases: projects.length,
  appStore: projects.filter((p) => p.status === 'Publicado na App Store').length,
  team: projects.filter((p) => p.format !== 'Individual').length,
};

/** Minúscula só na primeira letra (estilo da referência 1), preservando nomes próprios como iPhone e Auris. */
export const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/**
 * Imagens reais do projeto para os capítulos que não têm imagem própria —
 * assim todo story e todo fotograma da folha de contato tem algo para mostrar.
 */
export const fillerVisuals: Record<string, ProjectImage[]> = {
  auris: [aurisImages.icon, aurisImages.flow, aurisImages.journey],
  'zip-it': [zipitImages.illustration, zipitImages.listScreen, zipitImages.v1, zipitImages.insights, zipitImages.icon],
  'sky-bound': [skyboundImages.launch, skyboundImages.screensDark, skyboundImages.icon, skyboundImages.idvV1],
  aegis: [],
};

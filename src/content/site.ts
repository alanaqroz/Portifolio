import type { ExternalLink } from './types';
import { APP_STORE } from './projects';

export const person = {
  name: 'Alana Queiroz',
  nickname: 'Lana',
  role: 'desenvolvedora e designer nas horas vagas',
  intro:
    'Estudo Ciência da Computação na PUCPR, faço parte da Apple Developer Academy e aprendo construindo. Dois dos meus apps já estão na App Store.',
  disciplines: ['Computer Science', 'Product Design', 'Software Development'],
  based: 'Curitiba, PR',
  coords: '25°25′ S · 49°16′ O',
};

/**
 * Seções da página inicial, na ordem em que aparecem.
 * O menu e os rótulos "Seção 0X" usam esta lista, então a numeração fica sempre igual.
 */
export const sections = [
  { id: 'inicio', label: 'Início' },
  { id: 'trabalhos', label: 'Cases' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'contato', label: 'Contato' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

/** Rótulo de seção, sem número: só o nome, em minúsculas. */
export const sectionEyebrow = (id: SectionId) => sections.find((s) => s.id === id)!.label.toLowerCase();

export const socialLinks: ExternalLink[] = [
  { label: 'GitHub', href: 'https://github.com/alanaqroz' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alanaqroz/' },
];

export const publishedApps: ExternalLink[] = [
  { label: 'Zip It na App Store', href: APP_STORE.zipit },
  { label: 'Sky Bound na App Store', href: APP_STORE.skybound },
];

export const about = {
  title: 'A little far from home.',
  /**
   * A seção Sobre é uma conversa. As perguntas ("them") são só a moldura;
   * as respostas ("me") são o texto da Lana, sem nada inventado.
   */
  chat: [
    { from: 'them', text: 'oi! quem é você?' },
    { from: 'me', text: 'Sou a Lana — Alana Queiroz no papel. Estudo Ciência da Computação na PUCPR e trabalho com desenvolvimento e design de produto.' },
    { from: 'them', text: 'de onde você é?' },
    { from: 'me', text: 'Sou de Marabá, no Pará. Aos 17 anos, saí de lá para morar sozinha em Curitiba e continuar meus estudos.' },
    { from: 'me', text: 'Foi uma mudança enorme: uma cidade nova, uma rotina nova e muita coisa para descobrir por conta própria.' },
    { from: 'them', text: 'e hoje?' },
    { from: 'me', text: 'Hoje divido o tempo entre a PUCPR e a Apple Developer Academy. Nos projetos, gosto de passar por mais de uma etapa — no Sky Bound, passei por todas: produto, interface, código e publicação.' },
    { from: 'them', text: 'o que tem aqui?' },
    { from: 'me', text: 'Um pouco desse caminho: projetos que construí, coisas que aprendi e ideias que ainda quero explorar.' },
  ] as { from: 'me' | 'them'; text: string }[],
  /**
   * Foto opcional. Para adicionar: coloque o arquivo em public/images/
   * e preencha { src: 'images/lana.webp', alt: 'Descrição da foto', width, height }.
   */
  photo: null as null | { src: string; alt: string; width: number; height: number },
  // Coordenadas aproximadas das duas cidades (fonte: IBGE / dados geográficos públicos)
  route: {
    from: { city: 'Marabá', state: 'PA', lat: '5°22′ S', lon: '49°07′ O' },
    to: { city: 'Curitiba', state: 'PR', lat: '25°25′ S', lon: '49°16′ O' },
    distance: '≈ 2.200 km em linha reta',
  },
};

/**
 * "Como eu trabalho": hábitos que aparecem nos projetos.
 * Cada um aponta para o projeto que serve de prova — nada de qualidade solta.
 */
export const habits = [
  {
    title: 'Fecho o escopo antes de começar.',
    proof: 'O Sky Bound tinha uma semana. Ficou pronto porque aceitei que não ia fazer tudo o que queria.',
    project: 'sky-bound',
  },
  {
    title: 'Publico cedo, redesenho depois.',
    proof: 'A primeira versão do Zip It foi feita para chegar rápido à App Store. O redesign veio depois, avaliando as telas que já estavam no ar.',
    project: 'zip-it',
  },
  {
    title: 'Testo com quem vai usar.',
    proof: 'O Auris foi validado com uma usuária com baixa visão — e com o Accessibility Inspector antes disso.',
    project: 'auris',
  },
  {
    title: 'Escrevo para quem não estava lá.',
    proof: 'No AEGIS, minha parte foi o README, a Project Story e o roteiro do pitch: fazer quem avalia entender e reproduzir o sistema.',
    project: 'aegis',
  },
] as const;

export const education = [
  {
    place: 'PUCPR',
    title: 'Bacharelado em Ciência da Computação',
    detail: 'Pontifícia Universidade Católica do Paraná · Curitiba',
    status: 'Em andamento',
  },
  {
    place: 'Apple Developer Academy',
    title: 'Participante',
    detail: 'Desenvolvimento iOS, design e produto, em projetos individuais e em equipe',
    status: 'Em andamento',
  },
];

export type Skill = {
  name: string;
  /** slugs dos projetos onde a ferramenta foi usada (aparecem como ícones) */
  uses?: string[];
  /** quando não é um dos quatro projetos */
  note?: string;
};

export type SkillGroup = { id: string; title: string; caption: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: 'dev',
    title: 'desenvolvimento',
    caption: 'o que eu uso para construir',
    items: [
      { name: 'Swift e SwiftUI', uses: ['zip-it', 'sky-bound', 'auris'] },
      { name: 'SwiftData', uses: ['sky-bound'] },
      { name: 'MVVM', uses: ['zip-it', 'sky-bound'] },
      { name: 'Foundation Models', uses: ['zip-it'] },
      { name: 'WeatherKit', uses: ['zip-it'] },
      { name: 'AVFoundation (câmera)', uses: ['auris'] },
      { name: 'API da OpenAI', uses: ['auris'] },
      { name: 'RevenueCat e PostHog', uses: ['zip-it'] },
      { name: 'UIKit ↔ SwiftUI', uses: ['sky-bound'] },
      { name: 'Python, Java, JavaScript', note: 'projetos da graduação' },
    ],
  },
  {
    id: 'design',
    title: 'design de produto',
    caption: 'como eu penso antes de codar',
    items: [
      { name: 'UX e UI para iOS', uses: ['sky-bound', 'zip-it', 'auris'] },
      { name: 'Pesquisa com usuários e jornada', uses: ['auris'] },
      { name: 'Acessibilidade (VoiceOver, Dynamic Type)', uses: ['auris', 'sky-bound'] },
      { name: 'Redesign a partir do que está no ar', uses: ['zip-it'] },
      { name: 'Marketing e métricas de app', uses: ['zip-it'] },
      { name: 'Documentação e narrativa de produto', uses: ['aegis'] },
      { name: 'Prototipação no Figma', uses: ['sky-bound', 'zip-it', 'auris'] },
    ],
  },
  {
    id: 'tools',
    title: 'ferramentas',
    caption: 'onde o trabalho acontece',
    items: [
      { name: 'Xcode', uses: ['zip-it', 'sky-bound', 'auris'] },
      { name: 'Figma', uses: ['sky-bound', 'zip-it', 'auris'] },
      { name: 'App Store Connect', uses: ['zip-it', 'sky-bound'] },
      { name: 'Git e GitHub', uses: ['zip-it', 'sky-bound', 'auris', 'aegis'] },
      { name: 'Accessibility Inspector', uses: ['auris'] },
    ],
  },
];

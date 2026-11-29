import type { ProjectImage } from '../content/types';

/* Peças de interface da referência 1: ticket e conversa de celular. */

/** Ticket: cabeçalho claro + linhas rótulo/valor sobre degradê bordô. */
export function Ticket({
  kicker,
  title,
  thumb,
  rows,
  className = '',
}: {
  kicker?: string;
  title: string;
  thumb?: ProjectImage;
  rows: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <div className={`ticket ${className}`}>
      <div className="ticket__head">
        <div>
          {kicker && <p className="ticket__kicker">{kicker}</p>}
          <p className="ticket__title">{title}</p>
        </div>
        {thumb && (
          <div className="ticket__thumb">
            <img src={thumb.src} alt="" width={thumb.width} height={thumb.height} loading="lazy" />
          </div>
        )}
      </div>
      <dl className="ticket__rows">
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export type ChatMessage = { from: 'me' | 'them'; text: string; time?: string };

/** Conversa de celular. As mensagens "me" são da Lana. */
export function Chat({ name, messages, day, className = '' }: { name: string; messages: ChatMessage[]; day?: string; className?: string }) {
  return (
    <figure className={`chat ${className}`} aria-label={`Conversa com ${name}`}>
      <div className="chat__bar" aria-hidden="true">
        <span>‹</span>
        <span>
          <span className="chat__name">{name}</span>
          <br />
          <span className="chat__status">online</span>
        </span>
        <span>···</span>
      </div>
      <ol className="chat__log">
        {day && (
          <li className="chat__day" aria-hidden="true">
            {day}
          </li>
        )}
        {messages.map((m, i) => (
          <li key={i} className={`chat__msg chat__msg--${m.from}`}>
            <span className="visually-hidden">{m.from === 'me' ? 'Lana: ' : 'Pergunta: '}</span>
            {m.text}
            {m.time && <time>{m.time}</time>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

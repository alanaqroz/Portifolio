import { about, sectionEyebrow } from '../content/site';
import { Chat, Ticket } from '../components/Kit';
import { HandNote, PhotoPrint } from '../components/Paper';

/*
 * Sobre em TELA (referência 1): uma conversa de celular. As perguntas são só a
 * moldura; as respostas são o texto da Lana. Ao lado, o "ticket" da mudança
 * de Marabá para Curitiba — sem avião, só os fatos.
 */
export function About() {
  const { from, to, distance } = about.route;
  return (
    <section id="sobre" className="about surface-screen" aria-labelledby="about-title">
      <div className="container--wide about__grid">
        <header className="about__head" data-reveal>
          <p className="eyebrow">{sectionEyebrow('sobre')}</p>
          <h2 id="about-title" className="about__title">
            sobre
          </h2>
          <p className="about__sub" lang="en">
            {about.title}
          </p>
        </header>

        <div className="about__chat" data-reveal>
          <Chat name="Lana" day="hoje" messages={about.chat} />
        </div>

        <div className="about__side" data-reveal style={{ ['--reveal-delay' as string]: '150ms' }}>
          {about.photo && <PhotoPrint image={{ ...about.photo, caption: 'Lana' }} rotate={-3} tape className="about__photo" />}
          <Ticket
            kicker="a mudança"
            title={`${from.city} → ${to.city}`}
            rows={[
              { label: 'de', value: `${from.city}, ${from.state} · ${from.lat}` },
              { label: 'para', value: `${to.city}, ${to.state} · ${to.lat}` },
              { label: 'idade', value: '17 anos' },
              { label: 'distância', value: distance.replace('≈ ', '≈') },
              { label: 'longitude', value: `quase a mesma · ${to.lon.replace('49°16′ O', '~49° O')}` },
            ]}
          />
          <HandNote className="about__note" rotate={-4}>
            quase a mesma longitude: no mapa, é só descer
          </HandNote>
        </div>
      </div>
    </section>
  );
}

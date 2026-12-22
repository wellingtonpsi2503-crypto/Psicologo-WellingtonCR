import React from 'react';
import { useRevealOnScroll } from '../hooks/useIntersectionObserver';

const situations = [
  {
    title: 'Vazio e falta de sentido',
    text: 'Quando a vida parece seguir no automático e você se pergunta: “é só isso?”.',
  },
  {
    title: 'Luto, perdas e transições',
    text: 'Quando uma curva muda o caminho — uma perda, um fim, uma mudança que pede reorganização por dentro.',
  },
  {
    title: 'Ansiedade e insegurança',
    text: 'Quando o medo e a dúvida travam decisões e você precisa de presença para se posicionar diante da vida.',
  },
  {
    title: 'Cansaço de viver no automático',
    text: 'Quando tudo funciona por fora, mas por dentro falta direção, valor e vontade.',
  },
];

export function ForWhomSection() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="para-quem"
      ref={ref}
      className={`glass panel structure-panel ${isVisible ? 'reveal' : ''}`}
    >
      <div className="section-head center-head">
        <p className="eyebrow">Para quem é</p>
        <h3 className="title-font section-title center-title">
          Talvez você esteja em uma dessas curvas
        </h3>
        <p className="copy section-copy centered-copy">
          Você não precisa chegar com as palavras certas. A gente começa de onde você está.
        </p>
      </div>

      <div className="structure-grid">
        {situations.map((item) => (
          <article key={item.title} className="structure-card">
            <h4 className="title-font structure-title">{item.title}</h4>
            <p className="copy">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

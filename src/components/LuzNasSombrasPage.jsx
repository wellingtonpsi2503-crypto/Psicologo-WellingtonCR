import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useRevealOnScroll } from '../hooks/useIntersectionObserver';

const guidingIdeas = [
  {
    title: 'Autonomia e sentido',
    text: 'Ninguém recebe sentido pronto de outra pessoa; cada um descobre o seu, na própria vida.',
  },
  {
    title: 'Liberdade e responsabilidade',
    text: 'Somos livres para escolher nossa atitude, mesmo quando não escolhemos as circunstâncias.',
  },
  {
    title: 'Autotranscendência',
    text: 'O sentido aparece quando saímos de nós mesmos em direção a alguém, a um trabalho, a um valor.',
  },
];

export function LuzNasSombrasPage() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <div className="page-container dedicated-page">
      <header className="page-header glass">
        <div className="site-container">
          <a href={siteConfig.routes.home} className="back-link">
            ← Voltar para o início
          </a>
          <h1 className="title-font page-title">Luz nas sombras</h1>
          <p className="copy page-subtitle">
            <em>Sempre senti que dá para fazer de outra forma.</em>
          </p>
        </div>
      </header>

      <section ref={ref} className={`glass panel ${isVisible ? 'reveal' : ''}`}>
        <div className="site-container">
          <div className="approach-content">
            <p className="copy section-copy centered-copy long-copy">
              Eu sempre pensei muito. Não por ficar confuso sem saber, mas por sentir, lá no
              fundo, que sempre dá para fazer de outra forma.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              Foi esse sentimento que me levou ao meu trabalho de conclusão de curso em
              Psicologia. Nele, eu olhei para uma sombra antiga da saúde mental — e para uma
              luz possível.
            </p>
          </div>
        </div>
      </section>

      <section className="glass panel">
        <div className="site-container">
          <div className="section-head center-head">
            <p className="eyebrow">A sombra</p>
            <h2 className="title-font section-title center-title wide-center-title">
              Quando ser diferente era tratado como doença
            </h2>
          </div>

          <div className="approach-content">
            <p className="copy section-copy centered-copy long-copy">
              Durante muito tempo, os hospitais psiquiátricos foram lugares de exclusão. Muita
              gente foi internada não por estar doente, mas por ser diferente do que a
              sociedade aceitava na época.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              O filósofo Michel Foucault estudou como algumas instituições tentam controlar as
              pessoas, decidindo o que é “normal” e afastando quem foge desse padrão. No meu
              estudo, chamo essas formas de exclusão de estruturas “manicomialistas”. Elas não
              aparecem só nos hospitais: podem aparecer em escolas, prisões e em qualquer lugar
              onde uma pessoa é reduzida a um rótulo.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              A Reforma Psiquiátrica brasileira, com a Lei nº 10.216, de 2001, ajudou a mudar
              esse cenário. Mas ainda existem práticas que enxergam a pessoa só pelo
              diagnóstico, pelo número ou pelo preconceito. É contra isso que o meu estudo se
              levanta.
            </p>
          </div>
        </div>
      </section>

      <section className="glass panel">
        <div className="site-container">
          <div className="section-head center-head">
            <p className="eyebrow">A luz</p>
            <h2 className="title-font section-title center-title wide-center-title">
              A pessoa inteira, em busca de sentido
            </h2>
          </div>

          <div className="approach-content">
            <p className="copy section-copy centered-copy long-copy">
              A luz que eu encontrei veio da Logoterapia, criada por Viktor Frankl.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              Frankl propõe olhar o ser humano por inteiro — corpo, mente e também a dimensão
              espiritual, entendida aqui não como religião imposta, mas como aquilo que em nós
              busca sentido, valores e liberdade. Para ele, mesmo diante do sofrimento, a
              pessoa conserva dignidade, liberdade de atitude e responsabilidade pelas próprias
              escolhas.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              No meu estudo, revisei pesquisas publicadas entre 2019 e 2024 e encontrei um
              caminho comum: quando o cuidado reconhece a singularidade de cada pessoa, ele se
              torna mais humano, mais inclusivo e menos centrado só em remédio e diagnóstico.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              Três ideias guiam esse caminho:
            </p>
          </div>

          <div className="references-grid detailed-pillars-grid">
            {guidingIdeas.map((idea) => (
              <article key={idea.title} className="reference-card">
                <h3 className="title-font reference-title">{idea.title}</h3>
                <p className="copy reference-text">{idea.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="glass panel">
        <div className="site-container">
          <div className="section-head center-head">
            <p className="eyebrow">Meu estudo</p>
            <h2 className="title-font section-title center-title wide-center-title">
              “Desvelando luz nas sombras para além das estruturas ‘manicomialista’: uma revisão
              integrativa nas intrínsecas vias da Logoterapia”
            </h2>
          </div>

          <div className="approach-content">
            <p className="copy section-copy centered-copy long-copy">
              Trabalho de Conclusão de Curso em Psicologia, Faculdade UNINASSAU Mossoró, com
              orientação da Prof. Me. Vitoria Evelyn Rodrigues de Andrade.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              É um estudo teórico, de revisão da literatura. Ainda não foi publicado em revista
              científica — compartilho aqui porque ele diz muito sobre o psicólogo que eu
              procuro ser, e porque pode, um dia, crescer para novas pesquisas.
            </p>
          </div>
        </div>
      </section>

      <section className="glass panel">
        <div className="site-container">
          <div className="section-head center-head">
            <p className="eyebrow">Para você</p>
            <h2 className="title-font section-title center-title">
              O que isso tem a ver com você
            </h2>
          </div>

          <div className="approach-content">
            <p className="copy section-copy centered-copy long-copy">
              Se você já se sentiu tratado como problema por ser quem é — pelo seu jeito, pela
              sua história, pela sua dor —, quero que saiba: aqui, você não é um diagnóstico.
              Você é uma existência em busca de sentido.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              Como escrevi nas considerações finais do meu trabalho: a Logoterapia é como “uma
              lanterna nas sombras de um sistema que ainda insiste em reduzir o ser humano a
              diagnósticos, números ou estigmas”.
            </p>
            <p className="copy section-copy centered-copy long-copy">
              A vida não é uma reta: ela tem curvas. E em cada curva, um sentido pode nascer.
            </p>
          </div>

          <div className="luz-cta">
            <a
              href={siteConfig.agendaExternal}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Agendar uma sessão
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Falar no WhatsApp
            </a>
          </div>

          <p className="copy centered-copy luz-cta-note">
            Atendimento psicológico on-line, de segunda a sexta à noite, para adolescentes e
            adultos.
            <br />
            {siteConfig.professional.name} · Psicólogo · CRP {siteConfig.professional.crp}
          </p>
        </div>
      </section>

      <footer className="page-footer">
        <div className="site-container">
          <a href={siteConfig.routes.home} className="btn btn-secondary">
            Voltar para o início
          </a>
        </div>
      </footer>
    </div>
  );
}

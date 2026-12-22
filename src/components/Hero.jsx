import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useAnalytics } from '../hooks/useAnalytics';

export function Hero() {
  const { trackEvent } = useAnalytics();

  const handleWhatsAppClick = () => {
    trackEvent('contact_click', { method: 'whatsapp', location: 'hero' });
  };

  const handleAgendaClick = () => {
    trackEvent('agenda_click', { location: 'hero' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="site-container hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="title-font hero-title">
              {siteConfig.professional.name}
            </h1>
            <p className="hero-subtitle">
              Psicólogo - Logoterapia e clínica existencial
            </p>
            <p className="copy hero-description hero-description-justified">
              Olá, me chamo Wellington, seja bem-vindo(a).
              <br />
              <br />
              A vida não é uma reta: ela tem curvas, adversidades e encruzilhadas que
              exigem presença, ação e coragem. Meu trabalho é acompanhar você nessas
              curvas, com uma escuta guiada pela presença e pela responsabilidade —
              para além do sintoma e do diagnóstico, acolhendo sua história, sua
              subjetividade e sua singularidade.
              <br />
              <br />
              Atendo <strong>online, no período da noite</strong>, adolescentes e adultos,
              de segunda a sexta às 19h30, 20h30 e 21h30.
            </p>

            <div className="hero-actions">
              <a
                href={siteConfig.agendaExternal}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                onClick={handleAgendaClick}
              >
                Agendar uma sessão
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                onClick={handleWhatsAppClick}
              >
                Conversar pelo WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-image-shell">
            <img
              src={siteConfig.assets.portrait}
              alt={`Retrato de ${siteConfig.professional.name}`}
              className="hero-image"
              loading="eager"
            />
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <span className="scroll-text">Role para explorar</span>
          <svg
            className="scroll-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}

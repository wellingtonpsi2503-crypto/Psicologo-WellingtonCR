export const siteConfig = {
  whatsapp:
    import.meta.env.VITE_WHATSAPP_URL ||
    'https://wa.me/5584998299944?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20atendimento%20psicol%C3%B3gico.',

  instagram:
    import.meta.env.VITE_INSTAGRAM_URL ||
    'https://www.instagram.com/wellingtoncr_psi',

  calendly:
    import.meta.env.VITE_CALENDLY_URL ||
    'https://calendar.app.google/pEgsS1JfXsEUyyAB6',

  agendaExternal:
    import.meta.env.VITE_AGENDA_EXTERNAL_URL ||
    'https://agenda-online-nu.vercel.app/',

  analytics: {
    gaId: import.meta.env.VITE_GA_MEASUREMENT_ID,
    plausibleDomain: import.meta.env.VITE_PLAUSIBLE_DOMAIN,
  },

  routes: {
    home: '/',
    privacy: '/privacidade',
    approach: '/abordagem-e-pilares',
  },

  assets: {
    portrait: '/retrato-wellington.png',
    logo: '/logo-wellington.png',
  },

  seo: {
    title:
      'Francisco Wellington CR | Psicólogo - Logoterapia e Clínica Existencial',
    description:
      'Atendimento psicológico online e presencial orientado pela Logoterapia, voltado à construção de sentido diante dos desafios da existência.',
    privacyTitle:
      'Ética, Sigilo, Privacidade e Proteção de Dados | Francisco Wellington CR',
    privacyDescription:
      'Informações sobre sigilo profissional, atendimento on-line, privacidade e proteção de dados no site de Francisco Wellington CR.',
    approachTitle:
      'Abordagem e Pilares | Francisco Wellington CR',
    approachDescription:
      'Página dedicada à Logoterapia e à Psicologia Existencial, com apresentação da abordagem, pilares centrais e referências reais para aprofundamento.',
  },

  professional: {
    name: 'Francisco Wellington CR',
    crp: import.meta.env.VITE_CRP_NUMBER || '17/9701',
    specialties: ['Logoterapia', 'Clínica Existencial'],
  },

  navigation: [
    ['sobre', 'Sobre'],
    ['abordagem', 'Abordagem'],
    ['pilares', 'Pilares'],
    ['estrutura', 'Estrutura'],
    ['agenda', 'Agenda'],
    ['faq', 'Perguntas'],
    ['contato', 'Contato'],
  ],
};

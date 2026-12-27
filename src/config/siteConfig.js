export const siteConfig = {
  whatsapp:
    import.meta.env.VITE_WHATSAPP_URL ||
    'https://wa.me/5584998299944?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20atendimento%20psicol%C3%B3gico',

  instagram:
    import.meta.env.VITE_INSTAGRAM_URL ||
    'https://www.instagram.com/wellingtoncr_psi',

  calendly:
    import.meta.env.VITE_CALENDLY_URL ||
    'https://calendar.app.google/mpAAqmwsNVWZhHzf6',

  agendaExternal:
    import.meta.env.VITE_AGENDA_EXTERNAL_URL ||
    'https://agenda.wellingtoncrpsi.site/',

  analytics: {
    gaId: import.meta.env.VITE_GA_MEASUREMENT_ID,
    plausibleDomain: import.meta.env.VITE_PLAUSIBLE_DOMAIN,
  },

  // Atendimento presencial temporariamente indisponível (sem sala).
  // Para reativar, ajuste inPersonAvailable e os textos de formato abaixo.
  attendance: {
    inPersonAvailable: false,
    days: 'Segunda a sexta',
    schedule: '19h30, 20h30 e 21h30',
    format: 'Online à noite',
  },

  routes: {
    home: '/',
    privacy: '/privacidade',
    approach: '/abordagem-e-pilares',
    luzNasSombras: '/luz-nas-sombras',
  },

  assets: {
    portrait: '/retrato-wellington.png',
    logo: '/logo-wellington.png',
  },

  seo: {
    title:
      'Francisco Wellington CR | Psicólogo - Logoterapia e Clínica Existencial',

    description:
      'Atendimento psicológico online, no período da noite, orientado pela Logoterapia, voltado à construção de sentido diante dos desafios da existência.',

    privacyTitle:
      'Ética, Sigilo, Privacidade e Proteção de Dados | Francisco Wellington CR',

    privacyDescription:
      'Informações sobre sigilo profissional, atendimento on-line, privacidade e proteção de dados no site de Francisco Wellington CR.',

    approachTitle:
      'Abordagem e Pilares | Francisco Wellington CR',

    approachDescription:
      'Página dedicada à Logoterapia e à Psicologia Existencial, com apresentação da abordagem, pilares centrais e referências reais para aprofundamento.',

    luzNasSombrasTitle:
      'Luz nas sombras | Francisco Wellington CR',

    luzNasSombrasDescription:
      'Página sobre o estudo de Francisco Wellington CR a partir do seu TCC: uma luz sobre o tratamento histórico de pessoas consideradas diferentes, com a Logoterapia de Viktor Frankl e o pensamento de Foucault.',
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

export const contentData = {
  structureSteps: [
    {
      number: '01',
      title: 'Primeiro contato',
      text: 'O início do atendimento acolhe sua história, seu momento atual e as questões que hoje pedem maior atenção clínica.',
    },
    {
      number: '02',
      title: 'Alinhamento prático',
      text: 'Definimos formato, disponibilidade, frequência inicial e os combinados necessários para um processo organizado e sereno.',
    },
    {
      number: '03',
      title: 'Caminho terapêutico',
      text: 'O acompanhamento se sustenta em ética, constância e presença clínica, favorecendo elaboração, direção e aprofundamento.',
    },
  ],

  pillars: [
    {
      title: 'Liberdade da vontade',
      text: 'Mesmo diante de limites e sofrimento, a pessoa conserva a possibilidade de posicionar-se interiormente e responder de modo consciente à vida.',
    },
    {
      title: 'Vontade de sentido',
      text: 'A Logoterapia compreende que o ser humano é movido pela busca de significado, valor e direção existencial, e não apenas pela redução da dor.',
    },
    {
      title: 'Sentido da vida',
      text: 'Cada existência traz possibilidades concretas de sentido. A clínica favorece a percepção desses caminhos no cotidiano, nas relações e nas escolhas.',
    },
  ],

  faqs: [
    {
      q: 'Como funciona o primeiro atendimento?',
      a: 'O primeiro encontro é dedicado à escuta da sua história, à compreensão do momento vivido e ao alinhamento inicial do acompanhamento terapêutico.',
    },
    {
      q: 'A Logoterapia serve apenas para momentos de crise?',
      a: 'Não. Ela também favorece autoconhecimento, amadurecimento, reconexão com valores, responsabilidade e construção de sentido ao longo da vida.',
    },
    {
      q: 'O atendimento é online ou presencial?',
      a: 'No momento, o atendimento é exclusivamente online, no período da noite, de segunda a sexta. As sessões acontecem por videochamada, com sigilo e cuidado técnico.',
    },
    {
      q: 'Para quais públicos é voltado o atendimento?',
      a: 'O atendimento é direcionado a adolescentes e adultos, considerando as singularidades de cada fase da vida e de cada percurso existencial.',
    },
    {
      q: 'Como a frequência das sessões é definida?',
      a: 'A frequência inicial é alinhada no começo do processo, considerando o momento vivido, a disponibilidade e a necessidade clínica de continuidade.',
    },
    {
      q: 'O processo terapêutico é sigiloso?',
      a: 'Sim. O atendimento é conduzido com compromisso ético, respeito à confidencialidade e responsabilidade clínica em relação ao que é compartilhado.',
    },
    {
      q: 'Qual é o valor e a duração da sessão?',
      a: 'Cada sessão dura 50 minutos. O valor e a forma de pagamento são informados e combinados no primeiro contato, antes da confirmação do agendamento. Assim, você decide com todas as informações, sem compromisso.',
    },
    {
      q: 'E se eu precisar remarcar?',
      a: 'Imprevistos acontecem. Se precisar remarcar, avise pelo WhatsApp com a maior antecedência possível e a gente encontra um novo horário dentro da agenda.',
    },
    {
      q: 'Como faço para agendar um horário?',
      a: 'Você pode iniciar pelo WhatsApp ou acessar diretamente a agenda online para visualizar horários disponíveis e dar início ao atendimento.',
    },
  ],

  faqHighlights: [
    'Atendimento online à noite',
    'Adolescentes e adultos',
    'Organização prática com clareza',
  ],

  privacyPrinciples: [
    {
      title: 'Privacidade e confidencialidade',
      text: 'Francisco Wellington CR valoriza a privacidade, a proteção de dados pessoais e a confidencialidade das informações compartilhadas no contexto profissional, observando os deveres éticos aplicáveis ao exercício da Psicologia.',
    },
    {
      title: 'Uso necessário dos dados',
      text: 'Os dados fornecidos pelos usuários são utilizados de acordo com a finalidade para a qual foram disponibilizados, especialmente para contato, organização de solicitações e agendamento de atendimentos.',
    },
    {
      title: 'Cuidado com informações sensíveis',
      text: 'Os canais de contato e o formulário de agendamento não devem ser utilizados para o envio de relatos clínicos detalhados, diagnósticos ou outras informações sensíveis que não sejam necessárias ao primeiro contato ou à organização do atendimento.',
    },
  ],

  privacySections: [
    {
      title: '1. Sobre esta Política de Privacidade',
      text: 'Esta Política de Privacidade explica como dados pessoais podem ser tratados durante a utilização deste site, de seus canais de contato e de sua agenda online. O objetivo é apresentar, de forma clara, quais informações podem ser coletadas, para quais finalidades são utilizadas e quais direitos podem ser exercidos pelos titulares.',
    },
    {
      title: '2. Responsável pelo tratamento',
      text: 'O responsável pelas decisões relacionadas ao tratamento de dados pessoais realizado no contexto deste site e dos serviços de contato e agendamento é Francisco Wellington CR, profissional de Psicologia inscrito no CRP sob o nº 17/9701. Para assuntos relacionados à privacidade e proteção de dados, o titular poderá utilizar os canais de contato disponibilizados neste site.',
    },
    {
      title: '3. Quais dados podem ser tratados',
      text: 'Na utilização da agenda online, podem ser solicitados nome completo, endereço de e-mail, telefone ou WhatsApp, data e horário escolhidos, modalidade de atendimento (atualmente, online) e uma mensagem inicial opcional. Esses dados são utilizados para organizar e registrar a solicitação de agendamento e para realizar comunicações relacionadas ao atendimento.',
    },
    {
      title: '4. Mensagem inicial e informações sensíveis',
      text: 'O campo de mensagem inicial da agenda é opcional e deve ser utilizado apenas para observações breves relacionadas ao primeiro contato ou ao agendamento. Recomenda-se não inserir nesse campo diagnósticos, históricos clínicos detalhados, informações sobre medicamentos, relatos de crise ou outras informações pessoais sensíveis. O acompanhamento psicológico e o compartilhamento de informações clínicas devem ocorrer no contexto apropriado do atendimento profissional.',
    },
    {
      title: '5. Finalidades do tratamento',
      text: 'Os dados pessoais podem ser utilizados para responder solicitações de contato, verificar e organizar disponibilidade de horários, registrar solicitações de agendamento, criar compromissos na agenda profissional, enviar confirmações e comunicações relacionadas ao agendamento e prestar o serviço solicitado pelo titular.',
    },
    {
      title: '6. Agenda online e serviços de terceiros',
      text: 'A agenda online utiliza serviços tecnológicos de terceiros para consultar disponibilidade, registrar agendamentos e realizar comunicações relacionadas ao atendimento. Os dados necessários ao agendamento podem ser enviados aos serviços utilizados para integração com a agenda profissional e com o Google Calendar. Esses serviços também possuem suas próprias políticas e condições de tratamento de dados.',
    },
    {
      title: '7. WhatsApp e outros canais de contato',
      text: 'O site disponibiliza acesso ao WhatsApp e a outros canais externos de comunicação. Quando o titular opta por utilizar esses serviços, os dados e mensagens passam a ser tratados também pelas respectivas plataformas, de acordo com suas próprias políticas, termos e práticas de privacidade. O site não controla integralmente o tratamento realizado por essas plataformas.',
    },
    {
      title: '8. Dados de navegação e tecnologias digitais',
      text: 'O site pode utilizar recursos tecnológicos destinados ao funcionamento, segurança, melhoria da experiência e análise de utilização da página. Quando ferramentas de análise ou medição estiverem habilitadas, informações técnicas e de navegação poderão ser processadas conforme a configuração desses serviços e suas respectivas políticas de privacidade.',
    },
    {
      title: '9. Armazenamento e acesso',
      text: 'Os dados relacionados a contatos e agendamentos são mantidos pelo período necessário às finalidades para as quais foram coletados, considerando também obrigações legais, regulatórias, profissionais e a necessidade de manutenção de registros. O acesso deve ser restrito às pessoas e serviços que efetivamente necessitem dessas informações para as finalidades correspondentes.',
    },
    {
      title: '10. Segurança',
      text: 'São adotadas medidas técnicas e organizacionais razoáveis para reduzir riscos de acesso não autorizado, perda, alteração, divulgação ou uso indevido dos dados pessoais. Nenhum sistema conectado à internet pode oferecer garantia absoluta de segurança, mas são buscadas medidas compatíveis com a natureza das informações tratadas.',
    },
    {
      title: '11. Compartilhamento de dados',
      text: 'Os dados poderão ser tratados ou compartilhados com prestadores e plataformas tecnológicas utilizados para viabilizar o funcionamento do site, da agenda, das comunicações e dos serviços relacionados ao atendimento, sempre de acordo com as finalidades informadas. Também poderão ocorrer tratamentos quando necessários ao cumprimento de obrigação legal ou regulatória ou ao exercício regular de direitos.',
    },
    {
      title: '12. Direitos do titular',
      text: 'Nos termos da legislação aplicável, o titular pode solicitar informações sobre o tratamento de seus dados, confirmação da existência de tratamento, acesso aos dados, correção de informações incompletas ou inexatas e, quando cabível, anonimização, bloqueio, eliminação ou outras providências previstas na legislação. O exercício de determinados direitos pode estar sujeito às hipóteses legais de conservação de dados e aos deveres profissionais aplicáveis.',
    },
    {
      title: '13. Como exercer seus direitos',
      text: 'Solicitações relacionadas à privacidade e proteção de dados podem ser encaminhadas pelo canal oficial de contato disponibilizado neste site. Para proteger a privacidade do próprio titular, poderão ser solicitadas informações razoáveis para confirmar sua identidade antes do atendimento da solicitação.',
    },
    {
      title: '14. Sigilo profissional',
      text: 'As informações compartilhadas no contexto do atendimento psicológico são tratadas de acordo com os deveres éticos e profissionais aplicáveis à Psicologia. O sigilo profissional possui natureza própria e não se confunde integralmente com o tratamento de dados realizado pelo site ou por plataformas tecnológicas utilizadas para contato e agendamento.',
    },
    {
      title: '15. Atualizações desta Política',
      text: 'Esta Política de Privacidade poderá ser atualizada quando houver alterações relevantes no funcionamento do site, nos serviços utilizados, nas práticas de tratamento de dados ou nas obrigações legais aplicáveis. A versão disponibilizada nesta página será considerada a versão vigente.',
    },
    {
      title: '16. Contato',
      text: 'Para dúvidas, solicitações ou informações relacionadas à privacidade, proteção de dados e tratamento das informações pessoais, utilize o canal oficial de contato disponibilizado neste site.',
    },
  ],

  officialReferences: [
    {
      title: 'Código de Ética Profissional da/o Psicóloga/o',
      text: 'Documento oficial do CFP com os princípios, responsabilidades, deveres e parâmetros éticos do exercício profissional.',
      href: 'https://transparencia.cfp.org.br/wp-content/uploads/sites/29/2025/04/CodigoDeEtica_2025_Digital.pdf',
      label: 'Ler documento oficial',
    },
    {
      title: 'Atendimento psicológico on-line e Resolução CFP nº 09/2024',
      text: 'Página oficial explicativa sobre atendimento mediado por tecnologias digitais, vigência da resolução e orientações gerais do Sistema Conselhos.',
      href: 'https://transparencia.cfp.org.br/crp12/pergunta-frequente/atendimentopsicologicoonline/',
      label: 'Acessar orientação oficial',
    },
    {
      title: 'Lei Geral de Proteção de Dados Pessoais (LGPD)',
      text: 'Texto oficial da legislação brasileira que disciplina o tratamento de dados pessoais, inclusive em meios digitais.',
      href: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
      label: 'Consultar texto legal',
    },
  ],

  approachReferences: [
    {
      title: 'Viktor Frankl Institute — About Logotherapy',
      text: 'Apresentação institucional da Logoterapia como filosofia da existência e modalidade terapêutica, com síntese de princípios fundamentais.',
      href: 'https://www.viktorfranklinstitute.org/about-logotherapy/',
      label: 'Acessar fonte oficial',
    },
    {
      title: 'Viktor Frankl Institute Vienna — Logotherapy and Existential Analysis',
      text: 'Página oficial com explicações complementares sobre conceitos, atitude, sentido e elementos do trabalho logoterapêutico.',
      href: 'https://www.viktorfrankl.org/logotherapy.html',
      label: 'Ler referência',
    },
    {
      title: 'Books by Viktor Frankl',
      text: 'Página oficial com obras centrais de Viktor Frankl, incluindo títulos fundamentais para aprofundamento da abordagem.',
      href: 'https://www.viktorfrankl.org/books_by_vf.html',
      label: 'Ver obras',
    },
    {
      title: 'Springer — Logotherapy and Existential Analysis',
      text: 'Série e volumes acadêmicos dedicados ao desenvolvimento contemporâneo da Logoterapia e da Análise Existencial.',
      href: 'https://link.springer.com/series/13368/books',
      label: 'Consultar série',
    },
  ],
};

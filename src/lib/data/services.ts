import type { Service } from '../types';

/**
 * The service catalogue.
 *
 * Deliberately asymmetric across the two languages, because the two audiences
 * arrive for different reasons. Someone searching in English is coming to
 * Portugal: a destination wedding, a honeymoon, a morning in Lisbon. Someone
 * searching in Portuguese lives here and wants a batizado, a session of
 * finalistas, a corporate headshot before a job move. Publishing each list in
 * the other language would produce pages aimed at nobody, so `availableIn`
 * narrows them.
 *
 * `slug` is identity and the English URL word; `slugs.pt` is the Portuguese
 * one. Portuguese slugs are ASCII — see the note in `src/i18n/pathnames.ts`.
 *
 * No service names a city. A service that does is a leaf page wearing a
 * service's clothes: it duplicates a `service × city` page the catalogue
 * already builds, with its own sitemap row and a competing canonical. The one
 * exception is `lisbon-photoshoot`, which has genuinely distinct English
 * search volume as a head term.
 */
export const SERVICES: Service[] = [
  // ---------------------------------------------------------------- portrait
  {
    slug: 'portrait',
    slugs: { pt: 'retrato-estudio' },
    name: { en: 'Studio portrait', pt: 'Retrato de estúdio' },
    category: 'individual',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: [48, 72],
    description: {
      en: 'A controlled-light portrait session for a profile, a press kit or a book.',
      pt: 'Uma sessão em luz controlada para um perfil, um dossier de imprensa ou um book.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        'Selection made together at the end of the session',
        'Private gallery within 48–72 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        'Selecção feita em conjunto no fim da sessão',
        'Galeria privada em 48 a 72 horas',
      ],
    },
    faqs: [
      {
        question: { en: 'What should I bring?', pt: 'O que devo levar?' },
        answer: {
          en: 'Two or three plain tops, and whatever you actually wear to work. Fine stripes and small checks shimmer on screen; solid mid-tones do not.',
          pt: 'Duas ou três peças lisas, e aquilo que veste mesmo para trabalhar. Riscas finas e xadrez pequeno tremem no ecrã; os tons médios lisos não.',
        },
      },
    ],
  },
  {
    slug: 'lifestyle-portrait',
    slugs: { pt: 'retrato-lifestyle' },
    name: { en: 'Lifestyle portrait', pt: 'Retrato lifestyle' },
    category: 'individual',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: [48, 72],
    description: {
      en: 'The same portrait, made outdoors and in motion rather than against a background.',
      pt: 'O mesmo retrato, feito na rua e em movimento em vez de contra um fundo.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes, one location',
        'Private gallery within 48–72 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos, um local',
        'Galeria privada em 48 a 72 horas',
      ],
    },
    faqs: [],
  },

  // ----------------------------------------------------------------- couples
  {
    slug: 'couple',
    slugs: { pt: 'sessao-de-casal' },
    name: { en: 'Couple session', pt: 'Sessão de casal' },
    category: 'couples',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: [48, 72],
    description: {
      en: 'A walk through one neighbourhood at the hour the light is low, photographed as it happens.',
      pt: 'Um passeio por uma zona da cidade à hora em que a luz é baixa, fotografado à medida que acontece.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes, one location',
        'Timed around the light, not the diary',
        'Private gallery within 48–72 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos, um local',
        'Marcada em função da luz, não da agenda',
        'Galeria privada em 48 a 72 horas',
      ],
    },
    faqs: [
      {
        question: {
          en: 'We are not comfortable in front of a camera. Does that matter?',
          pt: 'Não somos à-vontade em frente à câmara. Isso é problema?',
        },
        answer: {
          en: 'It is the normal case, not the exception. The first few minutes are deliberately spent walking and talking rather than posing, and little from them is kept. What comes after is the session.',
          pt: 'É o caso normal, não a excepção. Os primeiros minutos passam-se a andar e a conversar, não a posar, e pouco deles fica. O que vem a seguir é a sessão.',
        },
      },
    ],
  },
  {
    slug: 'proposal',
    slugs: { pt: 'pedido-de-casamento' },
    name: { en: 'Proposal session', pt: 'Pedido de casamento' },
    category: 'couples',
    initialPrice: 350,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 48,
    description: {
      en: 'The moment itself, photographed from a distance, then a short session once the surprise is over.',
      pt: 'O momento em si, fotografado à distância, e depois uma sessão curta quando a surpresa já passou.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        'Location and timing scouted in advance',
        'Photographed unseen, then a few minutes together afterwards',
        'Private gallery within 48 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        'Local e hora reconhecidos com antecedência',
        'Fotografado sem ser visto, e depois uns minutos em conjunto',
        'Galeria privada em 48 horas',
      ],
    },
    faqs: [
      {
        question: { en: 'How do we agree a signal?', pt: 'Como combinamos um sinal?' },
        answer: {
          en: 'A fixed spot and a fixed minute, agreed the day before. Signals given on the day — a hand in a pocket, a phrase — fail, because you will be thinking about something else entirely.',
          pt: 'Um ponto fixo e um minuto fixo, combinados na véspera. Sinais dados no próprio dia — uma mão no bolso, uma frase — falham, porque vai estar a pensar noutra coisa.',
        },
      },
    ],
  },

  // ------------------------------------------------------------------ family
  {
    slug: 'family',
    slugs: { pt: 'fotografo-de-familia' },
    name: { en: 'Family session', pt: 'Fotografia de família' },
    category: 'family',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: [48, 72],
    description: {
      en: 'Outdoors, at the children’s pace, with enough frames that the good ones are not an accident.',
      pt: 'Ao ar livre, ao ritmo das crianças, com fotografias suficientes para que as boas não sejam um acaso.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes, one location',
        'Private gallery within 48–72 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos, um local',
        'Galeria privada em 48 a 72 horas',
      ],
    },
    faqs: [
      {
        question: { en: 'What time works with small children?', pt: 'Que hora resulta com crianças pequenas?' },
        answer: {
          en: 'Early morning, before the nap and before the heat. A late-afternoon session has better light and a worse mood, and the mood wins.',
          pt: 'De manhã cedo, antes da sesta e antes do calor. Ao fim da tarde a luz é melhor e a disposição é pior, e a disposição ganha sempre.',
        },
      },
    ],
  },
  {
    slug: 'maternity',
    slugs: { pt: 'sessao-de-gravidez' },
    name: { en: 'Maternity session', pt: 'Sessão de gravidez' },
    category: 'family',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: [48, 72],
    description: {
      en: 'Booked between 30 and 36 weeks, which is when it photographs best and is still comfortable.',
      pt: 'Marcada entre as 30 e as 36 semanas, que é quando fotografa melhor e ainda é confortável.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes, outdoors or at home',
        'Private gallery within 48–72 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos, ao ar livre ou em casa',
        'Galeria privada em 48 a 72 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'newborn',
    slugs: { pt: 'recem-nascido' },
    name: { en: 'Newborn session', pt: 'Sessão de recém-nascido' },
    category: 'family',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 72,
    description: {
      en: 'At home, in the first fortnight, working around feeds rather than against them.',
      pt: 'Em casa, nas primeiras duas semanas, a trabalhar à volta das mamadas e não contra elas.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes at your home, with natural light',
        'Private gallery within 72 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos em sua casa, com luz natural',
        'Galeria privada em 72 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'batizado',
    availableIn: ['pt'],
    name: { en: 'Christening', pt: 'Batizado' },
    category: 'family',
    initialPrice: 450,
    durationMinutes: 240,
    editedPhotos: 120,
    deliveryHours: 168,
    description: {
      en: 'Church ceremony and the meal that follows.',
      pt: 'A cerimónia na igreja e o almoço que se segue.',
    },
    deliverables: {
      en: ['120 retouched photographs', 'Ceremony and reception', 'Private gallery within a week'],
      pt: [
        '120 fotografias retocadas',
        'Cerimónia e copo-d’água',
        'Falamos com a paróquia sobre o que é permitido fotografar',
        'Galeria privada no prazo de uma semana',
      ],
    },
    faqs: [
      {
        question: { en: 'Can you photograph inside the church?', pt: 'Pode fotografar dentro da igreja?' },
        answer: {
          en: 'It depends on the parish, and it is asked beforehand, never on the day.',
          pt: 'Depende da paróquia, e pergunta-se antes, nunca no próprio dia. Há igrejas que pedem que o fotógrafo fique atrás de uma linha durante o rito; saber isso na véspera muda onde nos colocamos, e não estraga nada.',
        },
      },
    ],
  },

  // ---------------------------------------------------------------- weddings
  {
    slug: 'wedding',
    slugs: { pt: 'casamento' },
    name: { en: 'Wedding', pt: 'Casamento' },
    category: 'wedding',
    initialPrice: 1900,
    durationMinutes: 600,
    editedPhotos: 400,
    deliveryHours: 504,
    description: {
      en: 'Ten hours, from getting ready to the first hour of the party.',
      pt: 'Dez horas, dos preparativos à primeira hora da festa.',
    },
    deliverables: {
      en: [
        '400 retouched photographs',
        'Ten hours of coverage',
        'A timing plan agreed a month beforehand',
        'Private gallery within three weeks',
      ],
      pt: [
        '400 fotografias retocadas',
        'Dez horas de cobertura',
        'Plano de horários acordado um mês antes',
        'Galeria privada em três semanas',
      ],
    },
    faqs: [
      {
        question: {
          en: 'When should the ceremony be, for the photographs?',
          pt: 'A que horas deve ser a cerimónia, do ponto de vista das fotografias?',
        },
        answer: {
          en: 'Late enough that the portraits afterwards fall in the last hour of light. In Portugal in July that means a ceremony at six, not at four — at four you are photographing in overhead sun and everyone is squinting.',
          pt: 'Tarde o suficiente para que os retratos a seguir caiam na última hora de luz. Em Portugal, em Julho, isso quer dizer cerimónia às seis e não às quatro — às quatro fotografa-se com o sol a pique e toda a gente de olhos semicerrados.',
        },
      },
    ],
  },
  {
    slug: 'elopement',
    slugs: { pt: 'casamento-intimo' },
    name: { en: 'Elopement', pt: 'Casamento íntimo' },
    category: 'wedding',
    initialPrice: 1200,
    durationMinutes: 300,
    editedPhotos: 200,
    deliveryHours: 336,
    description: {
      en: 'Two of you, or a dozen, and five hours with no schedule to defend.',
      pt: 'Os dois, ou uma dúzia, e cinco horas sem horário a cumprir.',
    },
    deliverables: {
      en: [
        '200 retouched photographs',
        'Five hours of coverage',
        'Locations scouted for the hour you are there',
        'Private gallery within two weeks',
      ],
      pt: [
        '200 fotografias retocadas',
        'Cinco horas de cobertura',
        'Locais reconhecidos para a hora em que lá vai estar',
        'Galeria privada em duas semanas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'destination-wedding',
    availableIn: ['en'],
    name: { en: 'Destination wedding', pt: 'Casamento de destino' },
    category: 'wedding',
    initialPrice: 2600,
    durationMinutes: 720,
    editedPhotos: 500,
    deliveryHours: 504,
    description: {
      en: 'Twelve hours, two days on the ground, and the paperwork question answered before you book anything.',
      pt: 'Doze horas e dois dias no local.',
    },
    deliverables: {
      en: [
        '500 retouched photographs',
        'Twelve hours of coverage, plus a scouting visit the day before',
        'A written answer on what your ceremony does and does not require legally',
        'Private gallery within three weeks',
      ],
      pt: [
        '500 fotografias retocadas',
        'Doze horas de cobertura, mais uma visita de reconhecimento na véspera',
        'Galeria privada em três semanas',
      ],
    },
    faqs: [
      {
        question: {
          en: 'Can we actually get legally married in Portugal?',
          pt: 'Podemos mesmo casar legalmente em Portugal?',
        },
        answer: {
          en: 'Yes, and this is the part most couples get wrong because they are reading advice written for France or Italy. Portugal sets no residency requirement for foreigners: a civil marriage is processed at a Conservatória do Registo Civil, and what it needs is documents rather than time spent living here. Confirm the current list with the conservatória you will use — it varies by nationality — but the structural answer is that you do not have to live here first.',
          pt: 'Sim. Portugal não exige residência a estrangeiros: o processo preliminar de casamento corre numa Conservatória do Registo Civil e o que é preciso são documentos, não tempo de residência.',
        },
      },
    ],
  },

  // ---------------------------------------------------------------- vacation
  {
    slug: 'vacation',
    slugs: { pt: 'sessao-de-ferias' },
    name: { en: 'Holiday session', pt: 'Sessão de férias' },
    category: 'vacation',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 48,
    description: {
      en: 'Half an hour out of a trip, at the one time of day the place is worth photographing.',
      pt: 'Meia hora tirada a uma viagem, à única hora do dia em que o sítio vale a pena.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes, one neighbourhood',
        'Private gallery within 48 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos, uma zona',
        'Galeria privada em 48 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'honeymoon',
    availableIn: ['en'],
    name: { en: 'Honeymoon session', pt: 'Sessão de lua de mel' },
    category: 'vacation',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 48,
    description: {
      en: 'The one set of photographs of the two of you that is not from the wedding day.',
      pt: 'O único conjunto de fotografias dos dois que não é do dia do casamento.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes, one location',
        'Private gallery within 48 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos, um local',
        'Galeria privada em 48 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'lisbon-photoshoot',
    availableIn: ['en'],
    onlyIn: ['lisboa'],
    name: { en: 'Lisbon photoshoot', pt: 'Sessão fotográfica em Lisboa' },
    category: 'vacation',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 48,
    description: {
      en: 'A morning in the city, planned around where the light lands rather than around a list of sights.',
      pt: 'Uma manhã na cidade, planeada pela luz e não por uma lista de monumentos.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes at one miradouro',
        'Start time set by the light, which in summer means before eight',
        'Private gallery within 48 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos num miradouro',
        'Hora marcada pela luz, que no verão quer dizer antes das oito',
        'Galeria privada em 48 horas',
      ],
    },
    faqs: [
      {
        question: { en: 'Can we do the session on tram 28?', pt: 'Podemos fazer a sessão no eléctrico 28?' },
        answer: {
          en: 'Not on board, and the honest reason is that the 28E is a commuter line. Boarding with equipment at nine in the morning gets you a carriage full of people and gets in their way. The photographs worth having are of the tram passing — at Graça, Escolas Gerais or Portas do Sol, in the first hour of service. The 12E loop is quieter and runs the same street furniture.',
          pt: 'A bordo não. O 28E é uma linha de quem vive na cidade e a partir das nove vai cheio.',
        },
      },
    ],
  },

  // ---------------------------------------------------------------- business
  {
    slug: 'headshots',
    slugs: { pt: 'retrato-corporativo' },
    name: { en: 'Corporate headshots', pt: 'Retrato corporativo' },
    category: 'business',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 48,
    description: {
      en: 'One consistent look across a team, or one portrait that does not look like a passport photo.',
      pt: 'Um registo coerente para toda a equipa, ou um retrato que não pareça uma foto tipo passe.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        'At your office or in studio',
        'Consistent framing and background across a team',
        'Private gallery within 48 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        'No seu escritório ou em estúdio',
        'Enquadramento e fundo coerentes para toda a equipa',
        'Galeria privada em 48 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'personal-brand',
    slugs: { pt: 'personal-branding' },
    name: { en: 'Personal branding', pt: 'Personal branding' },
    category: 'business',
    initialPrice: 390,
    durationMinutes: 150,
    editedPhotos: 60,
    deliveryHours: 72,
    description: {
      en: 'A library of images for a site, a deck and a year of posts, made in one afternoon.',
      pt: 'Um acervo de imagens para um site, uma apresentação e um ano de publicações, feito numa tarde.',
    },
    deliverables: {
      en: [
        '60 retouched photographs',
        'Two and a half hours, two or three settings',
        'Vertical and horizontal crops of every key frame',
        'Private gallery within 72 hours',
      ],
      pt: [
        '60 fotografias retocadas',
        'Duas horas e meia, dois ou três cenários',
        'Cortes vertical e horizontal de cada imagem principal',
        'Galeria privada em 72 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'digital-nomad-headshots',
    availableIn: ['en'],
    name: { en: 'Remote-work headshots', pt: 'Retratos para trabalho remoto' },
    category: 'business',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 24,
    description: {
      en: 'A profile photograph made where you actually are, for people whose employer is four time zones away.',
      pt: 'Uma fotografia de perfil feita onde está mesmo.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        'Outdoors or in a co-working space, not a studio',
        'Square, 4:5 and banner crops of every keeper',
        'Private gallery within 24 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        'Ao ar livre ou num espaço de co-working, não em estúdio',
        'Recortes quadrado, 4:5 e banner de cada imagem escolhida',
        'Galeria privada em 24 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'eventos-de-empresa',
    availableIn: ['pt'],
    name: { en: 'Corporate event', pt: 'Eventos de empresa' },
    category: 'business',
    initialPrice: 600,
    durationMinutes: 300,
    editedPhotos: 200,
    deliveryHours: 72,
    description: {
      en: 'Conferences, launches and the annual dinner.',
      pt: 'Conferências, lançamentos e o jantar de final de ano.',
    },
    deliverables: {
      en: ['200 retouched photographs', 'Five hours', 'A first selection the same evening'],
      pt: [
        '200 fotografias retocadas',
        'Cinco horas de cobertura',
        'Uma primeira selecção na mesma noite, para comunicação',
        'Galeria privada em 72 horas',
      ],
    },
    faqs: [],
  },

  // -------------------------------------------------------------- commercial
  {
    slug: 'real-estate',
    slugs: { pt: 'fotografia-imobiliaria' },
    name: { en: 'Property & Alojamento Local', pt: 'Fotografia imobiliária e Alojamento Local' },
    category: 'commercial',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 24,
    description: {
      en: 'Interiors photographed at the hour the flat actually gets its light, for a listing that is not lying.',
      pt: 'Interiores fotografados à hora em que a casa recebe mesmo luz, para um anúncio que não engana.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        'Shot at the time of day the rooms face the sun',
        'Verticals corrected, colour cast removed',
        'Delivered within 24 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        'Fotografado à hora do dia em que as divisões apanham sol',
        'Verticais corrigidas e dominantes de cor removidas',
        'Entrega em 24 horas',
      ],
    },
    faqs: [],
  },
  {
    slug: 'food',
    slugs: { pt: 'fotografia-gastronomica' },
    name: { en: 'Restaurant & food', pt: 'Fotografia gastronómica' },
    category: 'commercial',
    initialPrice: 450,
    durationMinutes: 180,
    editedPhotos: 30,
    deliveryHours: 72,
    description: {
      en: 'A menu photographed in one service, in the room it is served in.',
      pt: 'Uma ementa fotografada num serviço, na sala onde é servida.',
    },
    deliverables: {
      en: ['30 retouched photographs', 'Up to twelve dishes', 'Shot on site, in daylight where the room allows', 'Delivered within 72 hours'],
      pt: [
        '30 fotografias retocadas',
        'Até doze pratos',
        'Fotografado no local, com luz natural sempre que a sala o permite',
        'Entrega em 72 horas',
      ],
    },
    faqs: [],
  },

  // ----------------------------------------------------------------- fashion
  {
    slug: 'book-de-modelo',
    // English since 2026-11: 58 impressions a month for editorial, beauty and
    // fashion photographer in Lisbon had no English page to land on.
    slugs: { en: 'model-portfolio' },
    onlyInByLocale: { en: ['lisboa'] },
    name: { en: 'Model portfolio', pt: 'Book de modelo' },
    category: 'fashion',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 168,
    description: {
      en: 'A portfolio an agency will actually look at.',
      pt: 'Um book que uma agência abre de facto.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        'Digitals and editorial frames',
        'Private gallery within a week',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        'Polaroids de agência e imagens editoriais no mesmo book',
        'Galeria privada em uma semana',
      ],
    },
    faqs: [],
  },

  // ------------------------------------------------------------------- other
  {
    slug: 'finalistas',
    availableIn: ['pt'],
    name: { en: 'Graduation', pt: 'Finalistas' },
    category: 'other',
    initialPrice: 270,
    durationMinutes: 30,
    editedPhotos: 15,
    editedPhotosMax: 20,
    deliveryHours: 72,
    description: {
      en: 'Capa e batina, in the city the tradition belongs to.',
      pt: 'Capa e batina, na cidade a que a tradição pertence.',
    },
    deliverables: {
      en: [
        '15–20 retouched photographs',
        '30 minutes, individual and group frames',
        'Private gallery within 72 hours',
      ],
      pt: [
        '15 a 20 fotografias retocadas',
        '30 minutos, individual e de grupo',
        'Marcações à volta da Queima das Fitas e da Latada',
        'Galeria privada em 72 horas',
      ],
    },
    faqs: [
      {
        question: { en: 'When should we book?', pt: 'Com que antecedência devemos marcar?' },
        answer: {
          en: 'Well before May.',
          pt: 'Bem antes de Maio. A semana da Queima esgota com meses de antecedência e é a única altura do ano em que a cidade inteira quer o mesmo fim de tarde. A Latada, no início do ano lectivo, é bastante mais fácil de marcar.',
        },
      },
    ],
  },

  // ------------------------------------------------------------------- video
  //
  // Video and drone. Sold nationally rather than per place: `onlyIn: []`
  // gives them no `service × city` pages, so no city page and no leaf links
  // to a video session, and the sitemap gains the four service pages only.
  // `editedPhotos` is 0 where nothing but footage is delivered; the cards and
  // the page show `videoOutput` instead of a photo count.
  {
    slug: 'reels-video',
    slugs: { pt: 'video-reels' },
    onlyIn: [],
    name: { en: 'Reels & short social video', pt: 'Reels e vídeo curto para redes sociais' },
    category: 'video',
    initialPrice: 290,
    durationMinutes: 60,
    editedPhotos: 0,
    deliveryHours: 168,
    videoOutput: { en: '3 vertical reels, 15–45 s', pt: '3 reels verticais, 15–45 s' },
    description: {
      en: 'An hour of filming in one place, cut into three vertical reels for Instagram, TikTok or YouTube Shorts.',
      pt: 'Uma hora de filmagem num só sítio, montada em três reels verticais para Instagram, TikTok ou YouTube Shorts.',
    },
    deliverables: {
      en: [
        '60 minutes of filming, one location',
        '3 edited vertical reels (9:16), 15–45 seconds each',
        'Licensed music or a clean version for your own sound',
        'Delivered within a week',
      ],
      pt: [
        '60 minutos de filmagem, um local',
        '3 reels verticais editados (9:16), de 15 a 45 segundos cada',
        'Música licenciada ou versão limpa para usar o seu próprio som',
        'Entrega em uma semana',
      ],
    },
    faqs: [
      {
        question: {
          en: 'Can the same session give us photographs as well?',
          pt: 'A mesma sessão pode dar-nos também fotografias?',
        },
        answer: {
          en: 'Yes, if you book it as a combined session. One person cannot film and photograph the same minute well, so for both you get a photographer and a videographer working side by side, or the hour is split between the two. The quote says which.',
          pt: 'Sim, se a marcar como sessão combinada. Uma só pessoa não filma e fotografa bem o mesmo minuto, por isso para as duas coisas trabalham lado a lado um fotógrafo e um videógrafo, ou a hora é dividida entre os dois. O orçamento diz qual das opções.',
        },
      },
    ],
  },
  {
    slug: 'wedding-film',
    slugs: { pt: 'filme-de-casamento' },
    onlyIn: [],
    name: { en: 'Wedding film', pt: 'Filme de casamento' },
    category: 'video',
    initialPrice: 1500,
    durationMinutes: 480,
    editedPhotos: 0,
    deliveryHours: 504,
    videoOutput: { en: '4–6 min film + ceremony', pt: 'Filme de 4–6 min + cerimónia' },
    description: {
      en: 'Eight hours of filming, from getting ready to the first dance, edited into a short film and a full ceremony cut.',
      pt: 'Oito horas de filmagem, dos preparativos à primeira dança, montadas num filme curto e na cerimónia completa.',
    },
    deliverables: {
      en: [
        'Up to 8 hours of filming on the day',
        'A 4–6 minute wedding film with licensed music',
        'The ceremony and speeches as a full-length edit',
        'Separate audio recorded for vows and speeches',
        'Highlight film within three weeks',
      ],
      pt: [
        'Até 8 horas de filmagem no dia',
        'Um filme de casamento de 4 a 6 minutos com música licenciada',
        'A cerimónia e os discursos numa montagem completa',
        'Som gravado à parte para os votos e os discursos',
        'Filme principal em três semanas',
      ],
    },
    faqs: [
      {
        question: {
          en: 'Do we need the videographer and the photographer from the same team?',
          pt: 'O videógrafo e o fotógrafo têm de ser da mesma equipa?',
        },
        answer: {
          en: 'It is not required, but it helps. Two people who have not worked together tend to end up in each other’s frames during the ceremony. Booked together through us, they agree positions before the day, and you deal with one quote and one point of contact.',
          pt: 'Não é obrigatório, mas ajuda. Duas pessoas que nunca trabalharam juntas acabam muitas vezes no enquadramento uma da outra durante a cerimónia. Marcados em conjunto connosco, combinam posições antes do dia, e os noivos tratam de um só orçamento e de um só contacto.',
        },
      },
    ],
  },
  {
    slug: 'drone-video',
    slugs: { pt: 'filmagem-com-drone' },
    onlyIn: [],
    name: { en: 'Drone photo & video', pt: 'Filmagem e fotografia com drone' },
    category: 'video',
    initialPrice: 350,
    durationMinutes: 60,
    editedPhotos: 15,
    deliveryHours: 168,
    videoOutput: { en: '15 aerial photos + 1 clip', pt: '15 fotos aéreas + 1 clip' },
    description: {
      en: 'Aerial photographs and a short edited clip from a registered drone operator, flown only where the rules allow it.',
      pt: 'Fotografias aéreas e um clip curto editado, por um operador de drone registado, só onde as regras o permitem.',
    },
    deliverables: {
      en: [
        'Up to 60 minutes on location, flight time included',
        '15 edited aerial photographs',
        'One edited aerial clip of 30–60 seconds, horizontal or vertical',
        'Airspace check for your location before the date',
        'Delivered within a week',
      ],
      pt: [
        'Até 60 minutos no local, incluindo o tempo de voo',
        '15 fotografias aéreas editadas',
        'Um clip aéreo editado de 30 a 60 segundos, horizontal ou vertical',
        'Verificação do espaço aéreo do local antes da data',
        'Entrega em uma semana',
      ],
    },
    faqs: [
      {
        question: {
          en: 'What happens if it is too windy to fly?',
          pt: 'O que acontece se houver vento a mais para voar?',
        },
        answer: {
          en: 'The pilot decides on the day, for safety, and the flight is moved to another date at no charge. On the Atlantic coast the wind usually drops early in the morning, which is also when the light is softest, so that is where we start.',
          pt: 'Quem decide é o piloto, no dia, por segurança, e o voo passa para outra data sem custos. Na costa atlântica o vento costuma acalmar cedo de manhã, que é também quando a luz é mais suave, por isso é por aí que começamos.',
        },
      },
    ],
  },
  {
    slug: 'brand-film',
    slugs: { pt: 'video-institucional' },
    onlyIn: [],
    name: { en: 'Hotel & brand film', pt: 'Vídeo institucional para hotéis e empresas' },
    category: 'video',
    initialPrice: 1200,
    durationMinutes: 240,
    editedPhotos: 0,
    deliveryHours: 336,
    videoOutput: { en: '60–90 s film + 3 cut-downs', pt: 'Filme de 60–90 s + 3 versões curtas' },
    description: {
      en: 'Half a day of filming at your hotel, restaurant or business, edited into a 60–90 second film and three short versions for social media.',
      pt: 'Meio dia de filmagem no seu hotel, restaurante ou empresa, montado num filme de 60 a 90 segundos e em três versões curtas para redes sociais.',
    },
    deliverables: {
      en: [
        'Half a day of filming (up to 4 hours), one site',
        'A 60–90 second film in 16:9 for your website',
        '3 vertical cut-downs for social media',
        'Commercial-use licence stated in the quote',
        'Delivered within two weeks',
      ],
      pt: [
        'Meio dia de filmagem (até 4 horas), um local',
        'Um filme de 60 a 90 segundos em 16:9 para o seu site',
        '3 versões verticais curtas para redes sociais',
        'Licença de uso comercial indicada no orçamento',
        'Entrega em duas semanas',
      ],
    },
    faqs: [
      {
        question: {
          en: 'Can staff and guests appear in the film?',
          pt: 'Os funcionários e os hóspedes podem aparecer no filme?',
        },
        answer: {
          en: 'Only with their written consent. Anyone recognisable signs an image release before they are filmed; guests who do not want to appear are kept out of frame. We bring the release form, and you decide who is asked.',
          pt: 'Só com autorização escrita. Quem for reconhecível assina uma autorização de uso de imagem antes de ser filmado; os hóspedes que não querem aparecer ficam fora de campo. Levamos o formulário, e é o cliente que decide a quem se pede.',
        },
      },
    ],
  },
];

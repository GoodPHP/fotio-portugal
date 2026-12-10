import type { Localized } from '../locales';
import type { ServiceSeo } from './service-seo';
import type { ServiceLanding } from './service-landing';

/**
 * Copy for the four video services: reels, wedding film, drone, and hotel or
 * brand film.
 *
 * Kept in one file because the four are read by different buyers but share
 * one subject — moving pictures instead of stills — and because nothing here
 * touches the photo sessions. Figures (prices, lengths, delivery) must agree
 * with `services.ts`. No client names, projects or reviews: the network has
 * none on video yet, and the page does not pretend otherwise.
 *
 * `VIDEO_EXTRAS` holds the two blocks a photo session page does not have: the
 * "combine with a photo session" panel, and, for the drone, a plain summary of
 * where you may and may not fly in Portugal.
 */

export const VIDEO_SERVICE_SEO: Record<string, ServiceSeo> = {
  'reels-video': {
    title: { en: 'Reels & Social Video in Portugal', pt: 'Vídeo para Reels e redes sociais' },
    description: {
      en: 'Three vertical reels from one hour of filming in Lisbon, Porto or the Algarve. Licensed music, delivered within a week. From €290, quoted in writing.',
      pt: 'Três reels verticais a partir de uma hora de filmagem em Lisboa, no Porto ou no Algarve. Música licenciada e entrega em uma semana. Desde 290 €.',
    },
    heading: {
      en: 'A reel is planned in seconds, not in minutes',
      pt: 'Um reel planeia-se em segundos, não em minutos',
    },
    paragraphs: {
      en: [
        'Most short video fails in the first second and a half, before anyone has decided whether to keep watching. That is why an hour of filming for three reels is not as generous as it sounds: each reel needs one opening shot strong enough to stop a thumb, a few seconds of movement that carries the story, and an ending that loops back cleanly. We plan those beats before the session, from the account the reels are for, so the hour is spent filming them rather than looking for them.',
        'Portugal makes the opening shot easy and the sound hard. The tiled façades, the river light in Lisbon and the Algarve cliffs read instantly on a phone screen; the trams, the wind off the Atlantic and the crowds at the viewpoints do not. We film early, when the streets are empty and the light is low, use a small microphone if you speak to camera, and deliver every reel twice — once with licensed music and once clean, so you can put a trending sound on it yourself.',
      ],
      pt: [
        'A maior parte dos vídeos curtos perde-se no primeiro segundo e meio, antes de alguém decidir se continua a ver. Por isso uma hora de filmagem para três reels não é tanto tempo como parece: cada reel precisa de um plano de abertura capaz de parar o dedo, de alguns segundos de movimento que levem a história e de um final que volte ao início sem corte. Esses momentos planeiam-se antes da sessão, a partir da conta para onde vão os reels, para que a hora sirva para os filmar e não para os procurar.',
        'Portugal facilita o plano de abertura e complica o som. Os azulejos, a luz do rio em Lisboa e as arribas do Algarve leem-se de imediato num ecrã de telemóvel; os eléctricos, o vento do Atlântico e a multidão nos miradouros não. Filmamos cedo, com as ruas vazias e a luz baixa, usamos um microfone pequeno se falar para a câmara, e entregamos cada reel duas vezes — uma com música licenciada e outra limpa, para poder pôr por cima o som que estiver a dar.',
      ],
    },
  },

  'wedding-film': {
    title: { en: 'Wedding Videographer in Portugal', pt: 'Videógrafo de casamento em Portugal' },
    description: {
      en: 'Up to eight hours of filming, a 4–6 minute wedding film and the full ceremony, with vows recorded on separate audio. From €1,500, agreed in writing.',
      pt: 'Até oito horas de filmagem, um filme de 4 a 6 minutos e a cerimónia completa, com os votos gravados em som à parte. Desde 1 500 €, por escrito.',
    },
    heading: {
      en: 'What a film keeps that the photographs cannot',
      pt: 'O que um filme guarda e as fotografias não',
    },
    paragraphs: {
      en: [
        'Couples who book a film almost always say the same thing afterwards: the part they watch again is not the dress or the venue, it is the sound. The vows in their own voices, a father’s speech, the moment the room laughed. That is why the most important equipment at a wedding film is not the camera but the small recorders on the officiant and at the microphone, and why we ask about the ceremony layout and the speeches a month before the day rather than on the morning.',
        'In Portugal, the day itself also needs planning around the light. Summer ceremonies at a quinta in the Douro or the Alentejo often start in hard afternoon sun; moving the portraits to the last hour before sunset changes the film more than any lens. The film is delivered in two parts: a 4–6 minute edit with licensed music, built around those voices, and the ceremony and speeches in full, as they happened, for the family members who could not travel.',
      ],
      pt: [
        'Os noivos que marcam um filme dizem quase sempre o mesmo depois: o que voltam a ver não é o vestido nem a quinta, é o som. Os votos nas suas próprias vozes, o discurso do pai, o momento em que a sala se riu. É por isso que o equipamento mais importante num filme de casamento não é a câmara, mas os pequenos gravadores no celebrante e junto ao microfone, e é por isso que perguntamos pela disposição da cerimónia e pelos discursos um mês antes, e não na própria manhã.',
        'Em Portugal o dia também se planeia em função da luz. As cerimónias de Verão numa quinta do Douro ou do Alentejo começam muitas vezes com sol forte de tarde; passar os retratos para a última hora antes do pôr do sol muda o filme mais do que qualquer objectiva. O filme é entregue em duas partes: uma montagem de 4 a 6 minutos com música licenciada, construída à volta dessas vozes, e a cerimónia e os discursos completos, tal como aconteceram, para a família que não pôde viajar.',
      ],
    },
  },

  'drone-video': {
    title: { en: 'Drone Photo & Video in Portugal', pt: 'Filmagem com drone em Portugal' },
    description: {
      en: 'Aerial photographs and a short clip from a registered operator, with the airspace checked for your location first. From €350, only where flying is allowed.',
      pt: 'Fotografias aéreas e um clip curto por um operador registado, com o espaço aéreo verificado antes. Desde 350 €, só onde é permitido voar.',
    },
    heading: {
      en: 'Why the first question is where, not when',
      pt: 'Porque a primeira pergunta é onde, e não quando',
    },
    paragraphs: {
      en: [
        'With a drone, the location decides more than the date. Large parts of Lisbon sit inside the airport’s controlled airspace, many beaches and natural parks have their own restrictions, and some of the most photographed places in the country cannot be flown over at all. So before we confirm a booking we check the exact place against the official airspace maps and tell you plainly whether it can be flown, whether it needs an authorisation, and how long that takes.',
        'When a place is open, the aerial view is what makes it legible: the shape of a quinta among its vineyards, a hotel against its stretch of coast, a wedding party small on a cliff above the Atlantic. Wind is the other limit. On the west coast it usually drops early in the morning, which is also when the light is softest, so most flights are planned then — and if the pilot judges the wind unsafe on the day, the flight moves to another date at no cost.',
      ],
      pt: [
        'Com um drone, o local decide mais do que a data. Grande parte de Lisboa fica dentro do espaço aéreo controlado do aeroporto, muitas praias e parques naturais têm restrições próprias, e alguns dos sítios mais fotografados do país não podem ser sobrevoados de todo. Por isso, antes de confirmarmos uma marcação, verificamos o local exacto nos mapas oficiais de espaço aéreo e dizemos com clareza se se pode voar, se é preciso autorização e quanto tempo demora.',
        'Quando o local está aberto, a vista aérea é o que o torna legível: a forma de uma quinta entre as vinhas, um hotel contra a sua faixa de costa, um casamento pequeno numa arriba sobre o Atlântico. O vento é o outro limite. Na costa oeste costuma acalmar cedo de manhã, que é também quando a luz é mais suave, por isso a maior parte dos voos planeia-se para essa hora — e se o piloto considerar o vento inseguro no dia, o voo passa para outra data sem custos.',
      ],
    },
  },

  'brand-film': {
    title: { en: 'Hotel & Brand Film in Portugal', pt: 'Vídeo institucional para hotéis' },
    description: {
      en: 'Half a day of filming at your hotel or business: a 60–90 second film for your website and three vertical cut-downs. From €1,200, licence included.',
      pt: 'Meio dia de filmagem no seu hotel ou empresa: um filme de 60 a 90 segundos para o site e três versões verticais. Desde 1 200 €, com licença.',
    },
    heading: {
      en: 'A short film is a list of decisions made beforehand',
      pt: 'Um filme curto é uma lista de decisões tomadas antes',
    },
    paragraphs: {
      en: [
        'Ninety seconds is very little time, and a hotel or restaurant film usually fails by trying to show everything: every room type, every dish, every view. The films that work pick three or four moments that only this place has — the breakfast terrace at eight, the pool at the hour the light turns gold, the chef plating the dish people come for — and build the film around them. We agree that shot list with you before the day, so half a day is enough.',
        'The film is delivered in the formats it will actually be used in: a 16:9 version for the website and booking platforms, and three vertical cut-downs for Instagram and TikTok. The quote states the licence in writing — where you may use the footage, for how long, and in paid advertising or not — so there is no question later. Staff and guests appear only with a signed image release, and anyone who prefers not to be filmed is kept out of frame.',
      ],
      pt: [
        'Noventa segundos é muito pouco tempo, e um filme de hotel ou restaurante costuma falhar por querer mostrar tudo: todos os quartos, todos os pratos, todas as vistas. Os filmes que resultam escolhem três ou quatro momentos que só aquele sítio tem — o terraço do pequeno-almoço às oito, a piscina à hora em que a luz fica dourada, o chef a empratar o prato pelo qual as pessoas lá vão — e constroem o filme à volta deles. Essa lista de planos combina-se consigo antes do dia, e assim meio dia chega.',
        'O filme é entregue nos formatos em que vai ser mesmo usado: uma versão 16:9 para o site e as plataformas de reservas, e três versões verticais curtas para Instagram e TikTok. O orçamento indica a licença por escrito — onde pode usar as imagens, durante quanto tempo e se pode ou não usá-las em publicidade paga — para não haver dúvidas depois. Funcionários e hóspedes só aparecem com autorização de imagem assinada, e quem preferir não ser filmado fica fora de campo.',
      ],
    },
  },
};

export const VIDEO_SERVICE_LANDING: Record<string, ServiceLanding> = {
  'reels-video': {
    promise: {
      en: 'Three vertical reels with a strong first second, filmed in Portugal’s best light and ready to post within a week.',
      pt: 'Três reels verticais com um primeiro segundo forte, filmados na melhor luz de Portugal e prontos a publicar numa semana.',
    },
    audience: {
      en: [
        { title: 'Creators and personal brands', text: 'A batch of content from one morning, shot by someone else, so you can be in the frame instead of holding the phone.' },
        { title: 'Couples and travellers', text: 'A short film of your trip that feels like the place — the light, the streets, the two of you — rather than a slideshow.' },
        { title: 'Small businesses', text: 'A shop, a studio or a café on video, for the profile people check before they decide to come in.' },
      ],
      pt: [
        { title: 'Criadores e marcas pessoais', text: 'Um lote de conteúdo numa só manhã, filmado por outra pessoa, para poder estar no plano em vez de segurar o telemóvel.' },
        { title: 'Casais e viajantes', text: 'Um pequeno filme da viagem que se parece com o sítio — a luz, as ruas, os dois — em vez de uma sequência de fotografias.' },
        { title: 'Pequenos negócios', text: 'Uma loja, um estúdio ou um café em vídeo, para o perfil que as pessoas vêem antes de decidirem entrar.' },
      ],
    },
    process: {
      en: [
        { title: 'Tell us the place and the account', text: 'Send the date, the city and the profile the reels are for. We reply with a written quote.' },
        { title: 'Plan the three reels', text: 'We agree the opening shot, the story and the format of each reel before the day, in a short message.' },
        { title: 'Film for an hour', text: 'One location, early or late for the light, with a small microphone if you speak to camera.' },
        { title: 'Receive the reels', text: 'Three edited vertical reels within a week, each with licensed music and as a clean version.' },
      ],
      pt: [
        { title: 'Diga-nos o sítio e a conta', text: 'Envie a data, a cidade e o perfil para onde vão os reels. Respondemos com um orçamento por escrito.' },
        { title: 'Planear os três reels', text: 'Combinamos o plano de abertura, a história e o formato de cada reel antes do dia, numa mensagem curta.' },
        { title: 'Filmar durante uma hora', text: 'Um local, cedo ou ao fim do dia por causa da luz, com um microfone pequeno se falar para a câmara.' },
        { title: 'Receber os reels', text: 'Três reels verticais editados em uma semana, cada um com música licenciada e numa versão limpa.' },
      ],
    },
    prepare: {
      en: [
        'Send two or three reels you like, from any account, so the edit has a reference.',
        'Wear solid colours: fine patterns flicker on a phone screen.',
        'If you will speak to camera, write the first sentence down — the rest comes easily.',
        'Plan for the sound: a quiet side street beats a busy viewpoint.',
      ],
      pt: [
        'Envie dois ou três reels de que goste, de qualquer conta, para a montagem ter uma referência.',
        'Vista cores lisas: padrões finos tremem no ecrã do telemóvel.',
        'Se for falar para a câmara, escreva a primeira frase — o resto sai com facilidade.',
        'Pense no som: uma rua lateral sossegada é melhor do que um miradouro cheio.',
      ],
    },
    faqs: [
      {
        question: { en: 'Who owns the reels?', pt: 'De quem são os reels?' },
        answer: {
          en: 'You may post them on your own accounts without limit. Paid advertising with them is agreed in the quote, because the licence for some music does not cover it.',
          pt: 'Pode publicá-los nas suas contas sem limite. O uso em publicidade paga combina-se no orçamento, porque a licença de algumas músicas não o cobre.',
        },
      },
      {
        question: { en: 'Can we have more than three reels?', pt: 'Podemos ter mais de três reels?' },
        answer: {
          en: 'Yes. More reels usually means more filming time or a second location; the quote states the price before you book.',
          pt: 'Sim. Mais reels significam normalmente mais tempo de filmagem ou um segundo local; o orçamento indica o preço antes de marcar.',
        },
      },
      {
        question: { en: 'Do you film with a phone?', pt: 'Filmam com telemóvel?' },
        answer: {
          en: 'No, with a camera and a stabiliser, in vertical format from the start. The reels are exported in the resolution Instagram and TikTok expect.',
          pt: 'Não, com câmara e estabilizador, em formato vertical desde o início. Os reels são exportados na resolução que o Instagram e o TikTok pedem.',
        },
      },
      {
        question: { en: 'What if it rains?', pt: 'E se chover?' },
        answer: {
          en: 'The session moves to another date at no cost, or indoors if that suits the reels. We decide together the day before.',
          pt: 'A sessão passa para outra data sem custos, ou para um interior se servir os reels. Decidimos em conjunto na véspera.',
        },
      },
    ],
  },

  'wedding-film': {
    promise: {
      en: 'A short wedding film built around your own voices, and the full ceremony for everyone who could not be there.',
      pt: 'Um filme de casamento curto construído à volta das vossas vozes, e a cerimónia completa para quem não pôde estar.',
    },
    audience: {
      en: [
        { title: 'Destination weddings', text: 'Couples marrying in Portugal with family abroad, who want the ceremony kept in full for those who stayed home.' },
        { title: 'Couples booking a photographer', text: 'Film alongside the photographs, with a team that agrees positions beforehand instead of meeting on the day.' },
        { title: 'Intimate weddings and elopements', text: 'A short day still deserves sound: the vows and the first words afterwards are what you will play again.' },
      ],
      pt: [
        { title: 'Casamentos de destino', text: 'Noivos que casam em Portugal com família no estrangeiro e querem a cerimónia guardada por inteiro para quem ficou em casa.' },
        { title: 'Noivos que já marcaram fotógrafo', text: 'Filme ao lado das fotografias, com uma equipa que combina posições antes, em vez de se conhecer no próprio dia.' },
        { title: 'Casamentos íntimos e elopements', text: 'Um dia curto também merece som: os votos e as primeiras palavras a seguir são o que vão voltar a ouvir.' },
      ],
    },
    process: {
      en: [
        { title: 'Ask for your date', text: 'Send the date, the venue and the hours you want covered. We reply with a written quote.' },
        { title: 'Plan the day', text: 'A month before, we agree the timing, the ceremony layout and where the microphones go.' },
        { title: 'Filming on the day', text: 'Up to eight hours, from getting ready to the first dance, working with your photographer.' },
        { title: 'Receive the film', text: 'The 4–6 minute film within three weeks; the full ceremony edit follows in a private link.' },
      ],
      pt: [
        { title: 'Pergunte pela sua data', text: 'Envie a data, o local e as horas que quer cobertas. Respondemos com um orçamento por escrito.' },
        { title: 'Planear o dia', text: 'Um mês antes, combinamos horários, a disposição da cerimónia e onde ficam os microfones.' },
        { title: 'Filmagem no dia', text: 'Até oito horas, dos preparativos à primeira dança, em conjunto com o vosso fotógrafo.' },
        { title: 'Receber o filme', text: 'O filme de 4 a 6 minutos em três semanas; a montagem completa da cerimónia segue num link privado.' },
      ],
    },
    prepare: {
      en: [
        'Tell us early if the officiant or the church has rules on filming during the ceremony.',
        'Ask the venue whether the speeches will use a microphone, and where it plugs in.',
        'Plan the portraits for the last hour before sunset, not straight after a midday ceremony.',
        'Choose one or two songs you would like in the film; we confirm they can be licensed.',
        'Give us one contact on the day who knows the timing.',
      ],
      pt: [
        'Avise cedo se o celebrante ou a igreja têm regras para filmar durante a cerimónia.',
        'Pergunte à quinta se os discursos vão ter microfone e onde se liga.',
        'Marque os retratos para a última hora antes do pôr do sol, não logo a seguir a uma cerimónia ao meio-dia.',
        'Escolha uma ou duas músicas para o filme; confirmamos se podem ser licenciadas.',
        'Dê-nos um contacto para o dia que conheça os horários.',
      ],
    },
    faqs: [
      {
        question: { en: 'Can we choose the music?', pt: 'Podemos escolher a música?' },
        answer: {
          en: 'You can suggest it. Commercial songs usually cannot be licensed for a film you share online, so we offer close alternatives from licensed libraries.',
          pt: 'Podem sugerir. As músicas comerciais normalmente não podem ser licenciadas para um filme partilhado online, por isso propomos alternativas próximas de bibliotecas licenciadas.',
        },
      },
      {
        question: { en: 'Do you use a drone at weddings?', pt: 'Usam drone nos casamentos?' },
        answer: {
          en: 'Only where the venue and the airspace allow it, and as an add-on to the quote. Drone photo and video has its own page with the rules.',
          pt: 'Só onde a quinta e o espaço aéreo o permitem, e como extra no orçamento. A filmagem com drone tem uma página própria com as regras.',
        },
      },
      {
        question: { en: 'Can we have the raw footage?', pt: 'Podemos ter as imagens em bruto?' },
        answer: {
          en: 'Unedited footage is not part of the standard package. If you want it, ask before the day and it is priced in the quote.',
          pt: 'As imagens em bruto não fazem parte do pacote base. Se as quiserem, peçam antes do dia e ficam incluídas no orçamento.',
        },
      },
      {
        question: { en: 'How far ahead should we book?', pt: 'Com que antecedência devemos marcar?' },
        answer: {
          en: 'As soon as the date and the venue are fixed. Saturdays from May to September fill first.',
          pt: 'Assim que a data e o local estiverem fechados. Os sábados de Maio a Setembro são os primeiros a esgotar.',
        },
      },
    ],
  },

  'drone-video': {
    promise: {
      en: 'Aerial photographs and a short clip of your place from above, with the airspace checked before we confirm the date.',
      pt: 'Fotografias aéreas e um clip curto do seu sítio visto de cima, com o espaço aéreo verificado antes de confirmarmos a data.',
    },
    audience: {
      en: [
        { title: 'Hotels, quintas and rentals', text: 'The building in its setting — the vineyard, the coast, the town — which a ground-level photograph cannot show.' },
        { title: 'Weddings and events', text: 'An overhead view of the venue and the guests, added to the photographer or the wedding film.' },
        { title: 'Property and land', text: 'Plots, villas and renovations seen whole, with their boundaries and their surroundings.' },
      ],
      pt: [
        { title: 'Hotéis, quintas e alojamento local', text: 'O edifício no seu contexto — a vinha, a costa, a vila — que uma fotografia ao nível do chão não mostra.' },
        { title: 'Casamentos e eventos', text: 'Uma vista de cima do local e dos convidados, como extra ao fotógrafo ou ao filme de casamento.' },
        { title: 'Imóveis e terrenos', text: 'Terrenos, moradias e obras vistos por inteiro, com os seus limites e a envolvente.' },
      ],
    },
    process: {
      en: [
        { title: 'Send the exact location', text: 'A pin or an address, and the date you have in mind.' },
        { title: 'Airspace check', text: 'We check the place on the official maps and tell you if it can be flown and what authorisation it needs.' },
        { title: 'Flight on the day', text: 'Up to an hour on location, usually early in the morning when the wind is lowest.' },
        { title: 'Receive the files', text: '15 edited aerial photographs and one 30–60 second clip within a week.' },
      ],
      pt: [
        { title: 'Envie o local exacto', text: 'Um pin ou uma morada, e a data que tem em mente.' },
        { title: 'Verificação do espaço aéreo', text: 'Verificamos o local nos mapas oficiais e dizemos se se pode voar e que autorização é precisa.' },
        { title: 'Voo no dia', text: 'Até uma hora no local, normalmente cedo de manhã, quando há menos vento.' },
        { title: 'Receber os ficheiros', text: '15 fotografias aéreas editadas e um clip de 30 a 60 segundos em uma semana.' },
      ],
    },
    prepare: {
      en: [
        'Send the location as a map pin rather than a name: many quintas share one.',
        'Ask the owner or manager for permission to take off from the property.',
        'Tell neighbours or guests if people will be in the shot.',
        'Keep a second date in mind in case the wind is too strong.',
      ],
      pt: [
        'Envie o local como pin no mapa e não pelo nome: muitas quintas têm nomes parecidos.',
        'Peça autorização ao proprietário ou gerente para descolar da propriedade.',
        'Avise vizinhos ou hóspedes se houver pessoas no plano.',
        'Tenha uma segunda data em mente, caso haja vento a mais.',
      ],
    },
    faqs: [
      {
        question: { en: 'Can you fly over Lisbon’s centre?', pt: 'Podem voar sobre o centro de Lisboa?' },
        answer: {
          en: 'Usually not. Much of central Lisbon is inside the airport’s controlled airspace. We check each address and tell you before you book; often a nearby location works instead.',
          pt: 'Normalmente não. Grande parte do centro de Lisboa fica no espaço aéreo controlado do aeroporto. Verificamos cada morada e dizemos antes de marcar; muitas vezes um local próximo resolve.',
        },
      },
      {
        question: { en: 'Is the pilot registered?', pt: 'O piloto está registado?' },
        answer: {
          en: 'Yes. Every flight is made by an operator registered under the European drone rules, with the pilot certificate the flight category requires.',
          pt: 'Sim. Todos os voos são feitos por um operador registado segundo as regras europeias de drones, com o certificado de piloto que a categoria do voo exige.',
        },
      },
      {
        question: { en: 'Can people be filmed from the air?', pt: 'Podem ser filmadas pessoas a partir do ar?' },
        answer: {
          en: 'Your own guests or staff, with their agreement, yes. We do not fly over crowds or film strangers in a way that identifies them.',
          pt: 'Os seus convidados ou funcionários, com o acordo deles, sim. Não sobrevoamos multidões nem filmamos desconhecidos de forma a serem identificados.',
        },
      },
      {
        question: { en: 'Can drone be added to another session?', pt: 'O drone pode juntar-se a outra sessão?' },
        answer: {
          en: 'Yes — to a wedding, a property shoot or a brand film. The quote lists it as a separate line.',
          pt: 'Sim — a um casamento, a uma sessão de imobiliário ou a um vídeo institucional. O orçamento indica-o numa linha à parte.',
        },
      },
    ],
  },

  'brand-film': {
    promise: {
      en: 'A 60–90 second film of your hotel, restaurant or business, with vertical versions for social media and a clear licence.',
      pt: 'Um filme de 60 a 90 segundos do seu hotel, restaurante ou empresa, com versões verticais para redes sociais e licença clara.',
    },
    audience: {
      en: [
        { title: 'Hotels and guesthouses', text: 'A film for the website and booking platforms that shows the stay rather than listing the amenities.' },
        { title: 'Restaurants and wineries', text: 'The kitchen, the room and the view, in the hour they look best, for the profile guests check first.' },
        { title: 'Studios, shops and services', text: 'A short introduction to the people and the work, for the website, LinkedIn or a pitch.' },
      ],
      pt: [
        { title: 'Hotéis e alojamento', text: 'Um filme para o site e as plataformas de reservas que mostra a estadia em vez de listar comodidades.' },
        { title: 'Restaurantes e adegas', text: 'A cozinha, a sala e a vista, na hora em que estão melhor, para o perfil que os clientes vêem primeiro.' },
        { title: 'Estúdios, lojas e serviços', text: 'Uma apresentação curta das pessoas e do trabalho, para o site, o LinkedIn ou uma proposta.' },
      ],
    },
    process: {
      en: [
        { title: 'Brief', text: 'Tell us what the film is for, where it will be used and the date. We reply with a written quote.' },
        { title: 'Shot list', text: 'We agree three or four key moments and the timing of the day with you beforehand.' },
        { title: 'Half a day of filming', text: 'Up to four hours on site, planned around the light and your guests.' },
        { title: 'Edit and delivery', text: 'The film and three vertical cut-downs within two weeks, with one round of changes.' },
      ],
      pt: [
        { title: 'Briefing', text: 'Diga-nos para que serve o filme, onde vai ser usado e a data. Respondemos com um orçamento por escrito.' },
        { title: 'Lista de planos', text: 'Combinamos consigo três ou quatro momentos-chave e o horário do dia com antecedência.' },
        { title: 'Meio dia de filmagem', text: 'Até quatro horas no local, planeadas em função da luz e dos seus clientes.' },
        { title: 'Montagem e entrega', text: 'O filme e três versões verticais em duas semanas, com uma ronda de alterações.' },
      ],
    },
    prepare: {
      en: [
        'Pick the rooms, dishes or spaces that only you have; leave the rest out.',
        'Decide who on the team is happy to appear, and have them sign the image release.',
        'Plan the filming for a quiet day, or warn guests in advance.',
        'Have the space ready an hour before: beds made, tables set, lights on.',
        'Send your logo and any brand colours for the titles.',
      ],
      pt: [
        'Escolha os quartos, os pratos ou os espaços que só o seu sítio tem; o resto fica de fora.',
        'Decida quem da equipa aceita aparecer e peça-lhes que assinem a autorização de imagem.',
        'Marque a filmagem para um dia calmo, ou avise os clientes com antecedência.',
        'Tenha o espaço pronto uma hora antes: camas feitas, mesas postas, luzes acesas.',
        'Envie o logótipo e as cores da marca para os títulos.',
      ],
    },
    faqs: [
      {
        question: { en: 'Can we use the film in paid ads?', pt: 'Podemos usar o filme em anúncios pagos?' },
        answer: {
          en: 'Yes, if the quote says so. The licence states where and how long the footage may be used, including paid advertising.',
          pt: 'Sim, se o orçamento o indicar. A licença diz onde e durante quanto tempo as imagens podem ser usadas, incluindo publicidade paga.',
        },
      },
      {
        question: { en: 'Do you add text and subtitles?', pt: 'Acrescentam texto e legendas?' },
        answer: {
          en: 'Yes. Titles, your logo and subtitles in English or Portuguese are part of the edit; other languages can be quoted.',
          pt: 'Sim. Títulos, o logótipo e legendas em português ou inglês fazem parte da montagem; outras línguas podem ser orçamentadas.',
        },
      },
      {
        question: { en: 'Can you also take photographs on the same day?', pt: 'Também podem fazer fotografias no mesmo dia?' },
        answer: {
          en: 'Yes, with a photographer working alongside the videographer. It saves preparing the space twice.',
          pt: 'Sim, com um fotógrafo a trabalhar ao lado do videógrafo. Poupa preparar o espaço duas vezes.',
        },
      },
      {
        question: { en: 'How many changes can we ask for?', pt: 'Quantas alterações podemos pedir?' },
        answer: {
          en: 'One round of changes to the edit is included. Further rounds are quoted if needed.',
          pt: 'Está incluída uma ronda de alterações à montagem. Rondas adicionais são orçamentadas se forem precisas.',
        },
      },
    ],
  },
};

/** A panel offering the photo sessions that go with a video service. */
export interface VideoCombine {
  heading: Localized;
  text: Localized;
  /** Photo service ids; any not offered in the page's language is skipped. */
  services: string[];
}

/** A plain-text section of rules or notes, rendered before the FAQ. */
export interface VideoNotes {
  heading: Localized;
  paragraphs: Localized<string[]>;
}

export interface VideoExtra {
  combine: VideoCombine;
  notes?: VideoNotes;
}

export const VIDEO_EXTRAS: Record<string, VideoExtra> = {
  'reels-video': {
    combine: {
      heading: { en: 'Combine it with a photo session', pt: 'Junte uma sessão fotográfica' },
      text: {
        en: 'Book the reels together with a photo session and a photographer and a videographer work side by side, in the same place and the same light. One quote, one date.',
        pt: 'Marque os reels junto com uma sessão fotográfica e um fotógrafo e um videógrafo trabalham lado a lado, no mesmo sítio e com a mesma luz. Um orçamento, uma data.',
      },
      services: ['personal-brand', 'couple', 'vacation'],
    },
  },
  'wedding-film': {
    combine: {
      heading: { en: 'Film and photographs on the same day', pt: 'Filme e fotografias no mesmo dia' },
      text: {
        en: 'Booked together, the photographer and the videographer plan positions and timing before the wedding, so neither ends up in the other’s frame during the vows.',
        pt: 'Marcados em conjunto, o fotógrafo e o videógrafo combinam posições e horários antes do casamento, para nenhum aparecer no plano do outro durante os votos.',
      },
      services: ['wedding', 'elopement', 'destination-wedding'],
    },
  },
  'drone-video': {
    combine: {
      heading: { en: 'Add the drone to a session', pt: 'Junte o drone a uma sessão' },
      text: {
        en: 'Aerial shots work best as part of a bigger story: the wedding venue from above, a property in its setting, a holiday on the coast. Ask for the drone as an add-on in the quote.',
        pt: 'Os planos aéreos resultam melhor como parte de uma história maior: a quinta do casamento vista de cima, um imóvel no seu contexto, umas férias na costa. Peça o drone como extra no orçamento.',
      },
      services: ['wedding', 'real-estate', 'vacation'],
    },
    notes: {
      heading: { en: 'Flying a drone in Portugal: the rules in short', pt: 'Voar com drone em Portugal: as regras em resumo' },
      paragraphs: {
        en: [
          'Portugal applies the European drone rules (EU Regulations 2019/945 and 2019/947). A drone with a camera must be flown by a registered operator, with the pilot certificate for the flight category; the national aviation authority, ANAC, keeps the register. In the open category the drone stays within the pilot’s sight and no higher than 120 metres, and does not fly over crowds.',
          'Location matters most. Airports and their controlled airspace — which covers much of central Lisbon, Porto and Faro — as well as military areas, some natural parks and other restricted zones need an authorisation or cannot be flown at all. Capturing aerial images may also need its own authorisation. Before confirming a date we check the exact place on the official airspace maps and tell you what applies. We fly only where it is permitted, and the pilot can cancel on the day for wind or safety, with a new date at no cost.',
        ],
        pt: [
          'Portugal aplica as regras europeias para drones (Regulamentos UE 2019/945 e 2019/947). Um drone com câmara tem de ser pilotado por um operador registado, com o certificado de piloto da categoria de voo; o registo é feito na ANAC, a autoridade nacional da aviação civil. Na categoria aberta o drone voa sempre à vista do piloto, até 120 metros de altura, e não sobrevoa aglomerações de pessoas.',
          'O local é o que mais conta. Os aeroportos e o seu espaço aéreo controlado — que abrange grande parte do centro de Lisboa, do Porto e de Faro — bem como zonas militares, alguns parques naturais e outras zonas restritas exigem autorização ou não podem ser sobrevoados. A captação de imagens aéreas pode também precisar de autorização própria. Antes de confirmar a data verificamos o local exacto nos mapas oficiais de espaço aéreo e dizemos o que se aplica. Só voamos onde é permitido, e o piloto pode cancelar no dia por vento ou segurança, com nova data sem custos.',
        ],
      },
    },
  },
  'brand-film': {
    combine: {
      heading: { en: 'Photographs from the same day', pt: 'Fotografias do mesmo dia' },
      text: {
        en: 'The space is ready, the team is there and the light is right: adding a photographer to the filming gives you stills for the website and the booking platforms without preparing everything twice.',
        pt: 'O espaço está pronto, a equipa está lá e a luz é a certa: juntar um fotógrafo à filmagem dá-lhe fotografias para o site e as plataformas de reservas sem preparar tudo duas vezes.',
      },
      services: ['real-estate', 'food', 'headshots', 'eventos-de-empresa'],
    },
  },
};

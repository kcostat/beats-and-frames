/* ==========================================================================
   DISCOTECA TROPICANA — Dedicated Immersive Page (Beats and Frames Lab)
   Kiko Costato & Zé Nigro • Selva Discos (SELVA 024)
   ========================================================================== */

const TROPICANA_DATA = {
  tracks: [
    {
      side: 'A',
      num: 'A1',
      title: 'Corpos Celestes',
      feat: 'feat. Estela Paixão',
      duration: '4:59',
      audio: 'assets/tropicana/a1-corpos-celestes.mp3',
      mood_pt: 'Glamour noturno, cordas cósmicas e groove de discoteca brasileira.',
      mood_en: 'Nighttime glamour, cosmic strings and Brazilian disco groove.',
      mood_es: 'Glamour nocturno, cuerdas cósmicas y groove de discoteca brasileña.',
      mood_fr: 'Glamour nocturne, cordes cosmiques et groove disco brésilien.',
      mood_ja: '夜のグラマー、コズミックなストリングス、ブラジリアン・ディスコのグルーヴ。'
    },
    {
      side: 'A',
      num: 'A2',
      title: 'Corpo Treme',
      feat: 'feat. Heloá Holanda',
      duration: '3:34',
      audio: 'assets/tropicana/a2-corpo-treme.mp3',
      mood_pt: 'Sabor amazônico, carimbó eletrificado e percussão pulsante.',
      mood_en: 'Amazonian flavour, electrified carimbó and pulsing percussion.',
      mood_es: 'Sabor amazónico, carimbó electrificado y percusión pulsante.',
      mood_fr: 'Saveur amazonienne, carimbó électrifié et percussions pulsantes.',
      mood_ja: 'アマゾンの風味、エレクトリックなカリンボーと脈打つパーカッション。'
    },
    {
      side: 'B',
      num: 'B1',
      title: 'Tobina',
      feat: 'feat. Zola Star',
      duration: '4:38',
      audio: 'assets/tropicana/b1-tobina.mp3',
      mood_pt: 'Guitarra congolesa de soukous fundida à percussão brasileira.',
      mood_en: 'Congolese soukous guitar fused with Brazilian percussion & vocals.',
      mood_es: 'Guitarra congoleña de soukous fusionada con percusión brasileña.',
      mood_fr: 'Guitare soukous congolaise fusionnée aux percussions et voix brésiliennes.',
      mood_ja: 'コンゴのスークース・ギターとブラジルのパーカッション＆ヴォーカルの融合。'
    },
    {
      side: 'B',
      num: 'B2',
      title: 'Não Pode Acabar',
      feat: 'feat. Zé Nigro',
      duration: '4:23',
      audio: 'assets/tropicana/b2-nao-pode-acabar.mp3',
      mood_pt: 'Batida crua e urbana, metais quentes e o grito de pista: a festa não pode acabar.',
      mood_en: 'Raw urban beat, blazing horns and the dancefloor anthem: the party must never end.',
      mood_es: 'Ritmo crudo y urbano, metales ardientes y el himno: la fiesta no puede acabar.',
      mood_fr: 'Rythme brut et urbain, cuivres brûlants et hymne de piste : la fête ne doit jamais finir.',
      mood_ja: '生々しい都会のビート、灼熱のホーン、そしてフロアのアンセム：パーティーは終われない。'
    },
    {
      group: 'remixes',
      side: 'R',
      num: 'R1',
      title: 'Corpo Treme (Bernardo Pinheiro Remix)',
      feat: 'DJ / Remix: Bernardo Pinheiro',
      duration: '5:20',
      audio: 'assets/tropicana/rmx1-corpo-treme-bernardo-pinheiro.mp3',
      mood_pt: 'Releitura solar e hipnótica de Bernardo Pinheiro para o carimbó elétrico de pista.',
      mood_en: 'Sun-drenched, hypnotic dancefloor rework of Corpo Treme by Bernardo Pinheiro.',
      mood_es: 'Relectura solar e hipnótica de Bernardo Pinheiro para el carimbó eléctrico de pista.',
      mood_fr: 'Relecture solaire et hypnotique de Bernardo Pinheiro pour le dancefloor.',
      mood_ja: 'Bernardo Pinheiroによる太陽のように眩しくヒプノティックなダンスフロア・リミックス。'
    },
    {
      group: 'remixes',
      side: 'R',
      num: 'R2',
      title: 'Não Pode Acabar (Gabto & Millos Kaiser Remix)',
      feat: 'DJs / Remix: Gabto & Millos Kaiser',
      duration: '5:50',
      audio: 'assets/tropicana/rmx2-nao-pode-acabar-gabto-millos-kaiser.mp3',
      mood_pt: 'Versão estendida de pista pelos fundadores da Selvagem e Selva Discos, Gabto & Millos Kaiser.',
      mood_en: 'Extended peak-time club remix by Selvagem & Selva Discos duo Gabto & Millos Kaiser.',
      mood_es: 'Versión extendida de club por Gabto & Millos Kaiser (Selvagem / Selva Discos).',
      mood_fr: 'Version club étendue signée par le duo Gabto & Millos Kaiser (Selvagem / Selva Discos).',
      mood_ja: 'Selvagem / Selva DiscosのGabto & Millos Kaiserによるピークタイム仕様のクラブ・リミックス。'
    },
    {
      group: 'remixes',
      side: 'R',
      num: 'R3',
      title: 'Tobina (Voilaaa Remix)',
      feat: 'DJ / Remix: Voilaaa (Bruno Hovart)',
      duration: '6:12',
      audio: 'assets/tropicana/rmx3-tobina-voilaaa-vox.mp3',
      mood_pt: 'Afro-disco explosivo de Lyon assinado por Voilaaa, destacando os vocais de Zola Star.',
      mood_en: 'Explosive French afro-disco rework by Voilaaa, spotlighting Zola Star’s vocals.',
      mood_es: 'Afro-disco explosivo desde Lyon por Voilaaa, destacando las voces de Zola Star.',
      mood_fr: 'Afro-disco explosif signé Voilaaa, sublimant les voix de Zola Star.',
      mood_ja: 'フランス・リヨンのVoilaaaによる爆発的なアフロ・ディスコ・リミックス（ヴォーカル版）。'
    },
    {
      group: 'remixes',
      side: 'R',
      num: 'R4',
      title: 'Tobina (Voilaaa Remix Instrumental)',
      feat: 'DJ / Remix: Voilaaa (Bruno Hovart)',
      duration: '6:12',
      audio: 'assets/tropicana/rmx4-tobina-voilaaa-inst.mp3',
      mood_pt: 'Versão instrumental dub de pista do remix de Voilaaa — pura percussão, baixo e guitarra.',
      mood_en: 'Club-ready instrumental dub of Voilaaa’s remix — pure percussion, bassline and guitar.',
      mood_es: 'Versión instrumental dub del remix de Voilaaa — pura percusión, bajo y guitarra.',
      mood_fr: 'Version instrumentale dub du remix de Voilaaa — percussions, basse et guitare en fusion.',
      mood_ja: 'Voilaaaリミックスのインストゥルメンタル・ダブ版 — パーカッションとベース、ギターの純粋なグルーヴ。'
    }
  ],
  remixes: [
    {
      title: 'Corpo Treme (Bernardo Pinheiro Remix)',
      dj: 'Bernardo Pinheiro',
      tag: 'REMIXES EP • SELVA DISCOS'
    },
    {
      title: 'Não Pode Acabar (Gabto & Millos Kaiser Remix)',
      dj: 'Gabto & Millos Kaiser',
      tag: 'REMIXES EP • SELVA DISCOS'
    },
    {
      title: 'Tobina (Voilaaa Remix — Vox & Instrumental)',
      dj: 'Voilaaa',
      tag: 'REMIXES EP • SELVA DISCOS'
    }
  ],
  artworks: [
    {
      id: 'capa-fisica',
      img: 'assets/tropicana/capa-vinil-real.jpg',
      ratio: 'portrait',
      pt: {
        tag: 'CAPA 12" • EDIÇÃO FÍSICA',
        title: 'Discoteca Tropicana — LP 12" na Prateleira',
        desc: 'O vermelho-laranja incandescente de Renato Breder recortando palmeiras, selva, onças e flares de globo espelhado dentro da tipografia psicodélica.'
      },
      en: {
        tag: '12" SLEEVE • PHYSICAL EDITION',
        title: 'Discoteca Tropicana — 12" LP in the Crates',
        desc: 'Renato Breder’s blazing vermilion jacket framing palms, jungle wildlife and disco star-flares inside custom psychedelic cutout lettering.'
      },
      es: {
        tag: 'PORTADA 12" • EDICIÓN FÍSICA',
        title: 'Discoteca Tropicana — LP 12" en la Batea',
        desc: 'El rojo-naranja vibrante de Renato Breder recortando palmeras, selva y destellos de bola de espejos dentro de la tipografía psicodélica.'
      }
    },
    {
      id: 'encarte-completo',
      img: 'assets/tropicana/arte-disco-frente-verso-vinis.jpg',
      ratio: 'portrait',
      pt: {
        tag: 'FRENTE, VERSO & VINIS LADO A/B',
        title: 'Encarte Completo & Selos Selva Discos',
        desc: 'A arquitetura gráfica completa do 12": capa, contracapa com textos bilíngues em português e inglês, janela noturna tropical e os selos botânicos dos lados A e B.'
      },
      en: {
        tag: 'FRONT, BACK & SIDE A/B LABELS',
        title: 'Full Gatefold Art & Selva Discos Labels',
        desc: 'The complete 12" graphic system: front jacket, bilingual PT/EN back cover liner notes, warm tropical club window photography and botanical Side A/B center labels.'
      },
      es: {
        tag: 'FRENTE, DORSO Y VINILOS A/B',
        title: 'Arte Completo y Etiquetas Selva Discos',
        desc: 'El sistema gráfico completo del 12": portada, contraportada bilingüe, fotografía nocturna tropical y etiquetas botánicas de los lados A y B.'
      }
    },
    {
      id: 'capa-remixes',
      img: 'assets/tropicana/capa-remixes.jpg',
      ratio: 'square',
      pt: {
        tag: 'ARTE DOS REMIXES',
        title: 'Discoteca Tropicana — Remixes',
        desc: 'Expansão hipnótica da capa original em ondas concêntricas vermelhas sobre o cosmos noturno, celebrando as releituras de Gabto & Millos Kaiser e Voilaaa.'
      },
      en: {
        tag: 'REMIXES ARTWORK',
        title: 'Discoteca Tropicana — Remixes',
        desc: 'A hypnotic expansion of the original jacket in concentric vermilion waves over the night cosmos, celebrating reworks by Gabto & Millos Kaiser and Voilaaa.'
      },
      es: {
        tag: 'ARTE DE REMIXES',
        title: 'Discoteca Tropicana — Remixes',
        desc: 'Expansión hipnótica de la portada original en ondas concéntricas rojas sobre el cosmos nocturno, celebrando los remixes de Gabto & Millos Kaiser y Voilaaa.'
      }
    },
    {
      id: 'palmeiras-cosmos',
      img: 'assets/tropicana/arte-palmeiras-pb.jpg',
      ratio: 'portrait',
      pt: {
        tag: 'UNIVERSO VISUAL • SELVA DISCOS',
        title: 'Palmeiras em P&B & Poeira Estelar',
        desc: 'O contraste entre o trópico analógico em preto e branco, o brilho espacial e o choque quente do vinil vermelho flutuando na atmosfera da Discoteca Tropicana.'
      },
      en: {
        tag: 'VISUAL UNIVERSE • SELVA DISCOS',
        title: 'Monochrome Palms & Cosmic Stardust',
        desc: 'High-contrast monochrome palms, shimmering stardust and the vermilion 12" vinyl floating in orbit.'
      },
      es: {
        tag: 'UNIVERSO VISUAL • SELVA DISCOS',
        title: 'Palmeras en B&N y Polvo Estelar',
        desc: 'El contraste entre el trópico analógico en blanco y negro, el brillo espacial y el choque vibrante del vinilo rojo.'
      }
    },
    {
      id: 'comentarios-cosmos',
      img: 'assets/tropicana/arte-comentarios-cosmos.jpg',
      ratio: 'portrait',
      pt: {
        tag: 'REPERCUSSÃO GLOBAL',
        title: 'Constelação de Comentários de DJs',
        desc: 'Reações de DJs e rádios internacionais — Didi Han (Rinse France), Eluize, Monty DJ (RRFM), Safiye (SWU.FM), Mogwaa, Lulah Francs e Nullmeridian.'
      },
      en: {
        tag: 'GLOBAL RECEPTION',
        title: 'Constellation of DJ Reactions',
        desc: 'Feedback from international DJs and radio hosts — Didi Han (Rinse France), Eluize, Monty DJ (RRFM), Safiye (SWU.FM), Mogwaa, Lulah Francs and Nullmeridian.'
      },
      es: {
        tag: 'REPERCUSIÓN GLOBAL',
        title: 'Constelación de Comentarios de DJs',
        desc: 'Reacciones de DJs y radios internacionales — Didi Han (Rinse France), Eluize, Monty DJ (RRFM), Safiye (SWU.FM), Mogwaa, Lulah Francs y Nullmeridian.'
      }
    },
    {
      id: 'carro-synths',
      img: 'assets/tropicana/carro-synths-still.jpg',
      ratio: 'square',
      pt: {
        tag: 'STILL DO FILME • KIKO & ZÉ',
        title: 'Estrada Noturna & Painel de Sintetizadores',
        desc: 'Kiko Costato e Zé Nigro a bordo de um Mercedes clássico transformado em nave analógica repleta de sintetizadores, cabos patch e drum machines.'
      },
      en: {
        tag: 'FILM STILL • KIKO & ZÉ',
        title: 'Midnight Highway & Analog Synth Dashboard',
        desc: 'Kiko Costato and Zé Nigro cruising inside a classic Mercedes transformed into an analog studio packed with synths, patch cables and drum machines.'
      },
      es: {
        tag: 'FOTOGRAMA • KIKO Y ZÉ',
        title: 'Carretera Nocturna y Sintetizadores Analógicos',
        desc: 'Kiko Costato y Zé Nigro a bordo de un Mercedes clásico convertido en cabina analógica llena de sintetizadores y cajas de ritmo.'
      }
    }
  ],
  quotes: [
    { author: 'J. Kriv', outlet: 'Razor N Tape / The Lot Radio', text: '“Classic vibes here! This is my kind of music. So it’s mom-approved as well.”' },
    { author: 'Mogwaa', outlet: 'Seoul / International DJ', text: '“This is such a wonderful EP! Dubby, Spacey and Funky. Definitely the kind of music I want to play under the sun!”' },
    { author: 'Didi Han', outlet: 'Rinse France', text: '“Nice bangers! I love it!”' },
    { author: 'Eluize', outlet: 'Berlin / Night Tide', text: '“These are SO fun!!!!!!!! Would love a dl! <3 So great!!”' },
    { author: 'Safiye', outlet: 'SWU.FM', text: '“Ooh yeah these are funky!”' },
    { author: 'Monty DJ', outlet: 'RRFM', text: '“Really enjoying this! :)”' },
    { author: 'Lulah Francs', outlet: 'DJ & Selector', text: '“So fun and different!”' }
  ],
  copy: {
    pt: {
      eyebrow: 'SELVA DISCOS 024 • EP 12" & REMIXES • KIKO COSTATO & ZÉ NIGRO',
      title: 'DISCOTECA TROPICANA',
      motto: '“A FESTA NÃO PODE ACABAR.”',
      lead: 'Uma ode à natureza multicultural da música brasileira e aos diferentes ritmos e sotaques ligados à matriz tropical-africana. Nascida da inquietude dos amigos Kiko Costato e Zé Nigro, a Discoteca Tropicana comunga da discoteca brasileira, do carimbó e do soukous para fazer o corpo tremer na pista.',
      cta_films: 'ASSISTIR AOS FILMES ↓',
      cta_art: 'EXPLORAR AS ARTES DO DISCO ↓',
      cta_listen: 'OUVIR NO GRAVADOR DE ROLO ▶',
      stat1: ['SELVA 024', 'Vinil 12" & Digital'],
      stat2: ['EP 12" + 4 REMIXES', 'Disco, Carimbó & Soukous'],
      stat3: ['KIKO & ZÉ NIGRO', 'Estúdio Navegantes • SP'],
      films_kicker: '01 // FILMES OFICIAIS • AMBIENTE DISCOTECA TROPICANA',
      films_heading: 'OS FILMES DO LANÇAMENTO',
      films_sub: 'Dois filmes verticais que traduzem o espírito da Discoteca Tropicana: Kiko Costato e Zé Nigro na estrada noturna num carro cheio de sintetizadores, e o filme dos comentários com DJs e colecionadores pelo mundo.',
      film1_badge: 'NOVO FILME • KIKO & ZÉ NO CARRO',
      film1_title: 'Na Estrada com Sintetizadores — EP & Remixes',
      film1_desc: 'Sob o céu estrelado, Kiko Costato e Zé Nigro cruzam a madrugada em um Mercedes clássico tomado por sintetizadores analógicos, anunciando o EP e os Remixes pela Selva Discos.',
      film2_badge: 'FILME DOS COMENTÁRIOS • SELVA DISCOS',
      film2_title: 'O Vinil pelo Mundo — Reações & Comentários',
      film2_desc: 'Lojas de discos, vitrolas e ouvintes segurando o 12" vermelho da Discoteca Tropicana enquanto ecoam os comentários de DJs e rádios internacionais.',
      play_film: 'REPRODUZIR FILME ▶',
      vinyl_kicker: '02 // FITA MASTER 1/4" • EP 12" & DISCO DE REMIXES',
      vinyl_heading: 'OUÇA NO GRAVADOR DE ROLO',
      vinyl_sub: 'Dê o play no gravador analógico de rolo ou selecione qualquer faixa do EP 12" e do disco de Remixes — com Bernardo Pinheiro, Gabto & Millos Kaiser e Voilaaa.',
      now_spinning: 'FITA EM MOVIMENTO • 15 IPS',
      ready_spin: 'PRONTO • FITA MASTER 1/4"',
      spin_hint: 'Selecione uma faixa ao lado e dê o play no gravador de rolo.',
      ep_group_label: 'DISCOTECA TROPICANA — EP 12" (SELVA 024)',
      remixes_group_label: 'DISCOTECA TROPICANA — REMIXES (SELVA DISCOS)',
      remixes_label: 'DISCO DE REMIXES',
      art_kicker: '03 // DIREÇÃO DE ARTE POR RENATO BREDER',
      art_heading: 'EXPLORE AS ARTES DO DISCO',
      art_sub: 'Clique em qualquer peça para abrir em tela cheia e observar cada detalhe — da capa física em vermelho-laranja ao encarte bilíngue, rótulos de vinil e arte psicodélica dos Remixes.',
      zoom_hint: 'AMPLIAR ARTE ↗',
      quotes_kicker: '03 // NAS PISTAS E RÁDIOS DO MUNDO',
      quotes_heading: 'O QUE OS DJS ESTÃO FALANDO',
      liner_p1: 'Nascida durante a pandemia como gesto de resistência e celebração da vida — sob o lema “A festa não pode acabar!” —, a Discoteca Tropicana é uma ode à diversidade rítmica do povo brasileiro e à maneira como a nossa música sempre nos convoca a mexer o corpo e ocupar a pista.',
      liner_p2: 'O projeto brota em São Paulo por uma razão clara: a metrópole que praticamente não dorme e pulsa o tempo inteiro concentra gente vinda de todos os cantos do Brasil — que ajudou a construir a cidade — ao lado de imigrantes do mundo todo. Numa mesma noite paulistana, atravessam-se ritmos e sotaques que carregam o traço vivo da nossa cultura.',
      liner_p3: 'Da inquietude criativa dos amigos Kiko Costato (DJ e diretor de cena) e Zé Nigro (produtor musical vencedor de 2 prêmios Grammy), o EP funde a discoteca brasileira a matrizes afro-brasileiras e afro-caribenhas como o carimbó e o soukous.',
      liner_p4: 'Do glamour noturno de “Corpos Celestes” e do balanço amazônico de “Corpo Treme” à guitarra congolesa de “Tobina” e ao refrão urbano de “Não Pode Acabar”, o EP inaugura esse território — abrindo caminho para um futuro álbum ainda mais completo.',
      credits_title: 'FICHA TÉCNICA COMPLETA (SELVA 024)',
      credits: [
        ['Produção', 'Zé Nigro'],
        ['Co-produção & Produção Executiva', 'Kiko Costato'],
        ['Produção Executiva Associada', 'Augusto Olivani'],
        ['Gravação', 'Zé Nigro • Estúdio Navegantes (São Paulo, Brasil)'],
        ['Mixagem', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Masterização', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Direção de Arte & Design', 'Renato Breder'],
        ['Selo', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: '',
      cta_box_title: 'Contato',
      cta_box_desc: '',
      cta_box_btn: 'CONVERSAR SOBRE A TROPICANA →'
    },
    en: {
      eyebrow: 'SELVA DISCOS 024 • 12" EP & REMIXES • KIKO COSTATO & ZÉ NIGRO',
      title: 'DISCOTECA TROPICANA',
      motto: '“THE PARTY MUST NEVER END.”',
      lead: 'An ode to the multicultural nature of Brazilian music and its diverse rhythms rooted in tropical-African heritage. Born out of the restlessness of friends Kiko Costato and Zé Nigro, Discoteca Tropicana blends Brazilian disco, carimbó and soukous into pure dancefloor electricity.',
      cta_films: 'WATCH THE FILMS ↓',
      cta_art: 'EXPLORE ALBUM ARTWORK ↓',
      cta_listen: 'PLAY ON REEL-TO-REEL ▶',
      stat1: ['SELVA 024', '12" Vinyl & Digital'],
      stat2: ['12" EP + 4 REMIXES', 'Disco, Carimbó & Soukous'],
      stat3: ['KIKO & ZÉ NIGRO', 'Estúdio Navegantes • SP'],
      films_kicker: '01 // OFFICIAL FILMS • DISCOTECA TROPICANA ATMOSPHERE',
      films_heading: 'THE RELEASE FILMS',
      films_sub: 'Two vertical films capturing the world of Discoteca Tropicana: Kiko Costato and Zé Nigro cruising the midnight highway in a synth-loaded Mercedes, plus the international DJ comments film.',
      film1_badge: 'LATEST FILM • KIKO & ZÉ IN THE CAR',
      film1_title: 'Midnight Synth Highway — EP & Remixes',
      film1_desc: 'Under a starry night sky, Kiko Costato and Zé Nigro drive a classic Mercedes packed with analog synthesizers to announce the EP and Remixes on Selva Discos.',
      film2_badge: 'THE COMMENTS FILM • SELVA DISCOS',
      film2_title: 'The Vinyl Around the World — DJ Reactions',
      film2_desc: 'Record stores, turntables and listeners holding up the iconic red 12" sleeve as international DJs and radio selectors react to the EP.',
      play_film: 'PLAY FILM ▶',
      vinyl_kicker: '02 // 1/4" MASTER TAPE • 12" EP & REMIXES',
      vinyl_heading: 'LISTEN ON THE REEL-TO-REEL DECK',
      vinyl_sub: 'Hit play on the analog reel-to-reel recorder or choose any track from the 12" EP and the Remixes release — featuring Bernardo Pinheiro, Gabto & Millos Kaiser and Voilaaa.',
      now_spinning: 'TAPE ROLLING • 15 IPS',
      ready_spin: 'READY • 1/4" MASTER TAPE',
      spin_hint: 'Select a track and hit play on the reel-to-reel deck.',
      ep_group_label: 'DISCOTECA TROPICANA — 12" EP (SELVA 024)',
      remixes_group_label: 'DISCOTECA TROPICANA — REMIXES (SELVA DISCOS)',
      remixes_label: 'REMIXES EP',
      art_kicker: '03 // ART DIRECTION BY RENATO BREDER',
      art_heading: 'EXPLORE THE ALBUM ARTWORK',
      art_sub: 'Click any piece to inspect fullscreen — from the physical vermilion 12" sleeve to the bilingual gatefold, center labels and psychedelic Remixes cover.',
      zoom_hint: 'INSPECT ARTWORK ↗',
      quotes_kicker: '03 // ON DANCEFLOORS & RADIO WORLDWIDE',
      quotes_heading: 'INTERNATIONAL DJ FEEDBACK',
      liner_p1: 'Born during the pandemic as a gesture of resistance and a celebration of life — under the motto “The party must never end!” — Discoteca Tropicana is an ode to Brazil’s rhythmic diversity and the irresistible way our music always moves the body to dance.',
      liner_p2: 'The project was conceived in São Paulo for a reason: a restless metropolis that never truly sleeps, bringing together people from every corner of Brazil who helped build the city alongside immigrants from across the globe. On any given night in São Paulo, you can cross distinct rhythms carrying the living pulse of Brazilian culture.',
      liner_p3: 'Sparked by friends Kiko Costato (DJ and film director) and Zé Nigro (two-time Grammy-winning producer), the EP fuses Brazilian disco with Afro-Brazilian and Afro-Caribbean traditions such as carimbó and Congolese soukous.',
      liner_p4: 'From the nocturnal glamour of “Corpos Celestes” and the Amazonian swing of “Corpo Treme” to the soukous guitar of “Tobina” and the raw urban anthem “Não Pode Acabar”, this EP sets the stage — opening the door to an even fuller album ahead.',
      credits_title: 'FULL STUDIO CREDITS (SELVA 024)',
      credits: [
        ['Produced by', 'Zé Nigro'],
        ['Co-produced & Executive Producer', 'Kiko Costato'],
        ['Associate Executive Producer', 'Augusto Olivani'],
        ['Recorded by', 'Zé Nigro • Estúdio Navegantes (São Paulo, Brazil)'],
        ['Mixed by', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Mastered by', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Art Direction & Design', 'Renato Breder'],
        ['Label', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: '',
      cta_box_title: 'Contact',
      cta_box_desc: '',
      cta_box_btn: 'TALK ABOUT TROPICANA →'
    },
    es: {
      eyebrow: 'SELVA DISCOS 024 • EP 12" Y REMIXES • KIKO COSTATO Y ZÉ NIGRO',
      title: 'DISCOTECA TROPICANA',
      motto: '“LA FIESTA NO PUEDE ACABAR.”',
      lead: 'Una oda a la naturaleza multicultural de la música brasileña y a sus ritmos de matriz tropical-africana. Nacida de la inquietud de Kiko Costato y Zé Nigro, Discoteca Tropicana mezcla disco brasileña, carimbó y soukous en pura descarga de pista.',
      cta_films: 'VER LOS FILMES ↓',
      cta_art: 'EXPLORAR LAS ARTES DEL DISCO ↓',
      cta_listen: 'ESCUCHAR EN CINTA DE CARRETE ▶',
      stat1: ['SELVA 024', 'Vinilo 12" y Digital'],
      stat2: ['EP 12" + 4 REMIXES', 'Disco, Carimbó y Soukous'],
      stat3: ['KIKO Y ZÉ NIGRO', 'Estúdio Navegantes • SP'],
      films_kicker: '01 // FILMES OFICIALES • ATMÓSFERA DISCOTECA TROPICANA',
      films_heading: 'LOS FILMES DEL LANZAMIENTO',
      films_sub: 'Dos filmes verticales que capturan el universo de Discoteca Tropicana: Kiko Costato y Zé Nigro en la carretera nocturna en un auto repleto de sintetizadores, y el filme de los comentarios de DJs por el mundo.',
      film1_badge: 'NUEVO FILME • KIKO Y ZÉ EN EL AUTO',
      film1_title: 'Carretera de Sintetizadores — EP y Remixes',
      film1_desc: 'Bajo el cielo estrellado, Kiko Costato y Zé Nigro conducen un Mercedes clásico lleno de sintetizadores analógicos anunciando el EP y los Remixes en Selva Discos.',
      film2_badge: 'FILME DE COMENTARIOS • SELVA DISCOS',
      film2_title: 'El Vinilo por el Mundo — Reacciones',
      film2_desc: 'Tiendas de discos y oyentes sosteniendo el 12" rojo mientras suenan los comentarios de DJs y radios internacionales.',
      play_film: 'REPRODUCIR FILME ▶',
      vinyl_kicker: '02 // CINTA MASTER 1/4" • EP 12" Y REMIXES',
      vinyl_heading: 'ESCUCHA EN EL GRABADOR DE CARRETE',
      vinyl_sub: 'Dale play al grabador analógico de carrete abierto o elige cualquier tema del EP 12" y del disco de Remixes — con Bernardo Pinheiro, Gabto & Millos Kaiser y Voilaaa.',
      now_spinning: 'CINTA RODANDO • 15 IPS',
      ready_spin: 'LISTO • CINTA MASTER 1/4"',
      spin_hint: 'Selecciona una pista y pulsa play en el grabador de carrete.',
      ep_group_label: 'DISCOTECA TROPICANA — EP 12" (SELVA 024)',
      remixes_group_label: 'DISCOTECA TROPICANA — REMIXES (SELVA DISCOS)',
      remixes_label: 'DISCO DE REMIXES',
      art_kicker: '03 // DIRECCIÓN DE ARTE POR RENATO BREDER',
      art_heading: 'EXPLORA LAS ARTES DEL DISCO',
      art_sub: 'Haz clic en cualquier pieza para verla en pantalla completa — desde la portada física 12" hasta la contraportada bilingüe y la edición Remixes.',
      zoom_hint: 'AMPLIAR ARTE ↗',
      quotes_kicker: '03 // EN PISTAS Y RADIOS DEL MUNDO',
      quotes_heading: 'QUÉ DICEN LOS DJS',
      liner_p1: 'Nacida durante la pandemia como gesto de resistencia y celebración de la vida — bajo el lema “¡La fiesta no puede acabar!” —, Discoteca Tropicana es una oda a la diversidad rítmica del pueblo brasileño y a la forma en que nuestra música nos invita siempre a mover el cuerpo y bailar.',
      liner_p2: 'El proyecto nace en São Paulo por una razón esencial: la metrópoli que casi no duerme y se mueve sin descanso reúne a personas de todos los rincones de Brasil que ayudaron a construirla, junto a inmigrantes de todo el mundo. En una misma noche paulistana se cruzan ritmos distintos que guardan el pulso vivo de nuestra cultura.',
      liner_p3: 'De la inquietud creativa de Kiko Costato (DJ y director) y Zé Nigro (productor ganador de 2 premios Grammy), el EP fusiona la discoteca brasileña con el carimbó y el soukous congoleño.',
      liner_p4: 'Del glamour nocturno de “Corpos Celestes” y el sabor amazónico de “Corpo Treme” a la guitarra de “Tobina” y el himno urbano “Não Pode Acabar”, el EP inaugura este universo — abriendo camino hacia un próximo álbum aún más completo.',
      credits_title: 'FICHA TÉCNICA COMPLETA (SELVA 024)',
      credits: [
        ['Producción', 'Zé Nigro'],
        ['Co-producción y Producción Ejecutiva', 'Kiko Costato'],
        ['Producción Ejecutiva Asociada', 'Augusto Olivani'],
        ['Grabación', 'Zé Nigro • Estúdio Navegantes (São Paulo)'],
        ['Mezcla', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Masterización', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Dirección de Arte y Diseño', 'Renato Breder'],
        ['Sello', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: '',
      cta_box_title: 'Contacto',
      cta_box_desc: '',
      cta_box_btn: 'HABLAR SOBRE TROPICANA →'
    },
    fr: {
      eyebrow: 'SELVA DISCOS 024 • EP 12" & REMIXES • KIKO COSTATO & ZÉ NIGRO',
      title: 'DISCOTECA TROPICANA',
      motto: '« LA FÊTE NE DOIT JAMAIS FINIR. »',
      lead: 'Une ode à la nature multiculturelle de la musique brésilienne et à ses rythmes issus de l’héritage tropical-africain. Née de l’effervescence des amis Kiko Costato et Zé Nigro, Discoteca Tropicana mêle disco brésilien, carimbó et soukous en pure électricité de piste.',
      cta_films: 'VOIR LES FILMS ↓',
      cta_art: 'EXPLORER LES VISUELS ↓',
      cta_listen: 'ÉCOUTER SUR MAGNÉTO À BANDES ▶',
      stat1: ['SELVA 024', 'Vinyle 12" & Digital'],
      stat2: ['EP 12" + 4 REMIXES', 'Disco, Carimbó & Soukous'],
      stat3: ['KIKO & ZÉ NIGRO', 'Estúdio Navegantes • SP'],
      films_kicker: '01 // FILMS OFFICIELS • UNIVERS DISCOTECA TROPICANA',
      films_heading: 'LES FILMS DE LA SORTIE',
      films_sub: 'Deux films verticaux qui capturent l’esprit de Discoteca Tropicana : Kiko Costato et Zé Nigro sur l’autoroute nocturne à bord d’une voiture remplie de synthétiseurs, et le film des réactions de DJs internationaux.',
      film1_badge: 'NOUVEAU FILM • KIKO & ZÉ EN VOITURE',
      film1_title: 'Autoroute Nocturne & Synthétiseurs — EP & Remixes',
      film1_desc: 'Sous un ciel étoilé, Kiko Costato et Zé Nigro conduisent une Mercedes classique chargée de synthétiseurs analogiques pour annoncer l’EP et les Remixes sur Selva Discos.',
      film2_badge: 'FILM DES COMMENTAIRES • SELVA DISCOS',
      film2_title: 'Le Vinyle autour du Monde — Réactions DJs',
      film2_desc: 'Disquaires, platines et auditeurs brandissant la pochette rouge 12" tandis que des DJs et radios internationales réagissent à l’EP.',
      play_film: 'LIRE LE FILM ▶',
      vinyl_kicker: '02 // BANDE MASTER 1/4" • EP 12" & REMIXES',
      vinyl_heading: 'ÉCOUTEZ SUR LE MAGNÉTOPHONE À BANDES',
      vinyl_sub: 'Lancez la lecture sur le magnétophone analogique à bandes ou choisissez un titre de l’EP 12" et du disque de Remixes — avec Bernardo Pinheiro, Gabto & Millos Kaiser et Voilaaa.',
      now_spinning: 'BANDE EN LECTURE • 15 IPS',
      ready_spin: 'PRÊT • BANDE MASTER 1/4"',
      spin_hint: 'Sélectionnez un titre et lancez la bande.',
      ep_group_label: 'DISCOTECA TROPICANA — EP 12" (SELVA 024)',
      remixes_group_label: 'DISCOTECA TROPICANA — REMIXES (SELVA DISCOS)',
      remixes_label: 'DISQUE DE REMIXES',
      art_kicker: '03 // DIRECTION ARTISTIQUE PAR RENATO BREDER',
      art_heading: 'EXPLORER LES VISUELS DU DISQUE',
      art_sub: 'Cliquez sur une pièce pour l’afficher en plein écran — de la pochette vermillon 12" au verso bilingue et à l’édition Remixes.',
      zoom_hint: 'AGRANDIR ↗',
      quotes_kicker: '03 // SUR LES PISTES ET RADIOS DU MONDE',
      quotes_heading: 'CE QUE DISENT LES DJS',
      liner_p1: 'Née pendant la pandémie comme geste de résistance et célébration de la vie — sous la devise « La fête ne doit jamais finir ! » —, Discoteca Tropicana célèbre la diversité rythmique du peuple brésilien et l’élan irrésistible de sa musique qui met toujours le corps en mouvement.',
      liner_p2: 'Le projet voit le jour à São Paulo pour une raison évidente : cette métropole qui ne dort presque jamais concentre des habitants venus de tous les coins du Brésil ainsi que des immigrants du monde entier. En une seule nuit paulistana, on y traverse des rythmes multiples qui portent l’empreinte vivante de notre culture.',
      liner_p3: 'Porté par les amis Kiko Costato (DJ et réalisateur) et Zé Nigro (producteur récompensé par 2 Grammy Awards), l’EP mêle disco brésilien, carimbó et soukous congolais.',
      liner_p4: 'Du glamour nocturne de « Corpos Celestes » et la chaleur amazonienne de « Corpo Treme » à la guitare de « Tobina » et l’hymne urbain « Não Pode Acabar », cet EP trace la voie vers un futur album encore plus complet.',
      credits_title: 'CRÉDITS STUDIO COMPLETS (SELVA 024)',
      credits: [
        ['Production', 'Zé Nigro'],
        ['Co-production & Production Exécutive', 'Kiko Costato'],
        ['Production Exécutive Associée', 'Augusto Olivani'],
        ['Enregistrement', 'Zé Nigro • Estúdio Navegantes (São Paulo, Brésil)'],
        ['Mixage', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Mastering', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Direction Artistique & Design', 'Renato Breder'],
        ['Label', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: '',
      cta_box_title: 'Contact',
      cta_box_desc: '',
      cta_box_btn: 'PARLER DE TROPICANA →'
    },
    ja: {
      eyebrow: 'SELVA DISCOS 024 • 12インチEP & リミックス • KIKO COSTATO & ZÉ NIGRO',
      title: 'DISCOTECA TROPICANA',
      motto: '「パーティーは終われない。」',
      lead: 'ブラジル音楽の多文化的な本質と、トロピカル・アフリカンに根ざした多彩なリズムへの賛歌。友人同士であるKiko CostatoとZé Nigroの衝動から生まれたDiscoteca Tropicanaは、ブラジリアン・ディスコ、カリンボー、スークースを融合させ、フロアを熱狂させます。',
      cta_films: '公式映像を見る ↓',
      cta_art: 'アートワークを見る ↓',
      cta_listen: 'オープンリールで試聴 ▶',
      stat1: ['SELVA 024', '12インチ盤＆デジタル'],
      stat2: ['12インチEP＋4リミックス', 'ディスコ・カリンボー・スークース'],
      stat3: ['KIKO & ZÉ NIGRO', 'Estúdio Navegantes • サンパウロ'],
      films_kicker: '01 // 公式映像 • DISCOTECA TROPICANA の世界',
      films_heading: 'リリース記念フィルム',
      films_sub: 'Discoteca Tropicanaの世界観を映し出す2本の縦型映像。アナログシンセを満載した車で夜のハイウェイを走るKiko Costato & Zé Nigroの映像と、世界中のDJコメント映像を収録。',
      film1_badge: '最新映像 • KIKO & ZÉ ドライブ編',
      film1_title: '真夜中のシンセ・ハイウェイ — EP & リミックス',
      film1_desc: '満天の星空の下、アナログ・シンセサイザーをぎっしり積んだクラシック・メルセデスで疾走するKiko CostatoとZé Nigroが、Selva DiscosからのEP＆リミックスを発表。',
      film2_badge: 'コメント映像 • SELVA DISCOS',
      film2_title: '世界を巡る12インチ盤 — DJリアクション集',
      film2_desc: 'レコード店やターンテーブル、象徴的な赤い12インチジャケットを掲げるリスナーたちと共に、海外DJやラジオ・セレクターのコメントを紹介。',
      play_film: '映像を再生 ▶',
      vinyl_kicker: '02 // 1/4インチ・マスターテープ • EP & リミックス',
      vinyl_heading: 'オープンリール・デッキで試聴する',
      vinyl_sub: 'アナログ・オープンリールデッキで再生ボタンを押すか、12インチEPおよびリミックス盤（Bernardo Pinheiro、Gabto & Millos Kaiser、Voilaaa参加）の各トラックを選んで試聴してください。',
      now_spinning: 'テープ再生中 • 15 IPS',
      ready_spin: 'スタンバイ • 1/4インチ・マスター',
      spin_hint: 'トラックを選んでオープンリールを再生してください。',
      ep_group_label: 'DISCOTECA TROPICANA — 12インチEP (SELVA 024)',
      remixes_group_label: 'DISCOTECA TROPICANA — REMIXES (SELVA DISCOS)',
      remixes_label: 'リミックス盤',
      art_kicker: '03 // アートディレクション：RENATO BREDER',
      art_heading: 'アルバム・アートワーク',
      art_sub: '各アートワークをクリックすると全画面で拡大表示できます。鮮やかな朱色の12インチジャケットからバイリンガル解説、リミックス盤まで。',
      zoom_hint: '拡大表示 ↗',
      quotes_kicker: '03 // 世界中のフロアとラジオから',
      quotes_heading: '海外DJのフィードバック',
      liner_p1: 'パンデミックの最中、抵抗の表現と生きる喜びの祝福として「パーティーは終われない！」を合言葉に誕生したDiscoteca Tropicanaは、ブラジルの豊かなリズムの多様性と、人々の身体を自然と踊らせる音楽の力を讃えるプロジェクトです。',
      liner_p2: '舞台は眠らない大都市サンパウロ。ブラジル各地から集まり街を築いてきた人々と、世界中からの移民が交差するこの街では、一晩のうちに多彩なリズムと生きた文化の息吹を体感することができます。',
      liner_p3: 'DJ・映像監督のKiko Costatoとグラミー賞2度受賞のプロデューサーZé Nigroの探究心から生まれ、ブラジリアン・ディスコにカリンボーやコンゴのスークースを融合させました。',
      liner_p4: '「Corpos Celestes」「Corpo Treme」「Tobina」、そして表題曲「Não Pode Acabar」へと続くこのEPは、次なるフルアルバムへと広がる新たな旅の幕開けです。',
      credits_title: 'スタジオ・クレジット (SELVA 024)',
      credits: [
        ['プロデュース', 'Zé Nigro'],
        ['共同プロデュース＆エグゼクティブ・プロデューサー', 'Kiko Costato'],
        ['アソシエイト・エグゼクティブ・プロデューサー', 'Augusto Olivani'],
        ['録音', 'Zé Nigro • Estúdio Navegantes（ブラジル・サンパウロ）'],
        ['ミキシング', 'Otavio Carvalho • Submarino Fantástico（サンパウロ）'],
        ['マスタリング', 'Felipe Tichauer • RedTraxx（アメリカ・マイアミ）'],
        ['アートディレクション＆デザイン', 'Renato Breder'],
        ['レーベル', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: '',
      cta_box_title: 'お問い合わせ',
      cta_box_desc: '',
      cta_box_btn: 'TROPICANAについて相談する →'
    }
  }
};

window.initTropicana = function initTropicana(getLang, onNavigate) {
  const root = document.getElementById('tropicana');
  if (!root) return null;

  let activeTrackIdx = 0;
  let isPlayingAudio = false;
  let lightboxArt = null;
  let starfieldCleanup = null;
  const audioEl = new Audio();
  audioEl.preload = 'metadata';

  function mountStarfield(canvas) {
    if (starfieldCleanup) {
      starfieldCleanup();
      starfieldCleanup = null;
    }
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = ['#ffffff', '#ffffff', '#ffffff', '#fff7e6', '#dbeafe', '#fde68a'];
    let stars = [];
    let width = 0;
    let height = 0;
    let rafId = null;

    function buildStars(now) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(180, Math.min(360, Math.round((width * height) / 4800)));
      stars = Array.from({ length: count }, () => {
        const bright = Math.random() < 0.16;
        const radius = bright
          ? 1.05 + Math.random() * 0.85
          : 0.4 + Math.random() * 0.75;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: radius,
          baseAlpha: bright ? 0.6 + Math.random() * 0.35 : 0.22 + Math.random() * 0.52,
          color: palette[Math.floor(Math.random() * palette.length)],
          sparkle: bright || Math.random() < 0.25,
          nextBlink: now + 1800 + Math.random() * 18000,
          blinkStart: 0,
          blinkDur: 0
        };
      });
    }

    function drawFrame(now) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        let alpha = s.baseAlpha;
        let glint = 0;

        if (!reducedMotion) {
          if (s.blinkDur > 0) {
            const elapsed = now - s.blinkStart;
            if (elapsed >= s.blinkDur) {
              s.blinkDur = 0;
              s.nextBlink = now + 4500 + Math.random() * 19000;
            } else {
              const p = elapsed / s.blinkDur;
              // Smooth pulse: gentle dip then bright twinkle peak and settle
              const wave = Math.sin(p * Math.PI);
              alpha = Math.min(1, s.baseAlpha * 0.55 + wave * 0.85);
              if (s.sparkle) glint = wave;
            }
          } else if (now >= s.nextBlink) {
            s.blinkStart = now;
            s.blinkDur = 750 + Math.random() * 850;
          }
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r + glint * 0.45, 0, Math.PI * 2);
        ctx.fill();

        if (glint > 0.25) {
          const arm = (s.r * 3.8 + 3.2) * glint;
          ctx.globalAlpha = glint * 0.72;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick(now) {
      if (!document.hidden && root.classList.contains('active')) {
        drawFrame(now);
      }
      rafId = requestAnimationFrame(tick);
    }

    const onResize = () => {
      const now = performance.now();
      buildStars(now);
      drawFrame(now);
    };

    const startNow = performance.now();
    buildStars(startNow);
    drawFrame(startNow);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }
    window.addEventListener('resize', onResize);

    starfieldCleanup = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }

  let vuRafId = null;
  let audioCtx = null;
  let analyserL = null;
  let analyserR = null;
  let mediaSourceConnected = false;

  function ensureAudioAnalyser() {
    if (mediaSourceConnected) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const src = audioCtx.createMediaElementSource(audioEl);
      const splitter = audioCtx.createChannelSplitter(2);
      analyserL = audioCtx.createAnalyser();
      analyserR = audioCtx.createAnalyser();
      analyserL.fftSize = 256;
      analyserR.fftSize = 256;
      analyserL.smoothingTimeConstant = 0.72;
      analyserR.smoothingTimeConstant = 0.72;
      src.connect(splitter);
      splitter.connect(analyserL, 0);
      splitter.connect(analyserR, 1);
      src.connect(audioCtx.destination);
      mediaSourceConnected = true;
    } catch (_) {
      analyserL = null;
      analyserR = null;
    }
  }

  let vuLevelL = 0;
  let vuLevelR = 0;
  const vuBufL = new Uint8Array(128);
  const vuBufR = new Uint8Array(128);

  function setVuNeedles(degL, degR) {
    const nL = root.querySelector('#rtr-needle-l');
    const nR = root.querySelector('#rtr-needle-r');
    if (nL) nL.style.transform = `rotate(${degL.toFixed(1)}deg)`;
    if (nR) nR.style.transform = `rotate(${degR.toFixed(1)}deg)`;
  }

  function startVuLoop() {
    if (vuRafId !== null) return;
    const step = (now) => {
      if (!isPlayingAudio) {
        vuLevelL *= 0.84;
        vuLevelR *= 0.84;
        setVuNeedles(-44 + vuLevelL * 84, -44 + vuLevelR * 84);
        if (vuLevelL < 0.01 && vuLevelR < 0.01) {
          setVuNeedles(-44, -44);
          vuRafId = null;
          return;
        }
        vuRafId = requestAnimationFrame(step);
        return;
      }

      let targetL = 0;
      let targetR = 0;
      if (analyserL && analyserR) {
        analyserL.getByteTimeDomainData(vuBufL);
        analyserR.getByteTimeDomainData(vuBufR);
        let sumL = 0;
        let sumR = 0;
        for (let i = 0; i < vuBufL.length; i++) {
          const dl = (vuBufL[i] - 128) / 128;
          const dr = (vuBufR[i] - 128) / 128;
          sumL += dl * dl;
          sumR += dr * dr;
        }
        targetL = Math.min(1, Math.sqrt(sumL / vuBufL.length) * 3.2);
        targetR = Math.min(1, Math.sqrt(sumR / vuBufR.length) * 3.2);
      }
      if (targetL < 0.02 && targetR < 0.02) {
        // Fallback organic disco-groove needle movement
        const t = now * 0.0045;
        targetL = 0.42 + Math.sin(t * 2.1) * 0.22 + Math.sin(t * 5.3) * 0.14 + Math.random() * 0.12;
        targetR = 0.40 + Math.cos(t * 2.0) * 0.21 + Math.sin(t * 4.7 + 0.8) * 0.14 + Math.random() * 0.12;
      }

      vuLevelL += (targetL - vuLevelL) * 0.28;
      vuLevelR += (targetR - vuLevelR) * 0.28;
      setVuNeedles(-44 + Math.min(1, vuLevelL) * 86, -44 + Math.min(1, vuLevelR) * 86);
      vuRafId = requestAnimationFrame(step);
    };
    vuRafId = requestAnimationFrame(step);
  }

  function stopAudio(resetPosition = false) {
    if (!audioEl.paused) audioEl.pause();
    if (resetPosition) {
      audioEl.currentTime = 0;
      const bar = root.querySelector('#trop-audio-progress');
      if (bar) bar.style.width = '0%';
      const counter = root.querySelector('#rtr-counter');
      if (counter) counter.textContent = '0000';
    }
    isPlayingAudio = false;
    updateDeckState();
    startVuLoop();
  }

  function stopVideos() {
    root.querySelectorAll('video').forEach(v => {
      if (!v.paused) v.pause();
    });
  }

  function updateDeckState() {
    const deck = root.querySelector('.rtr-deck');
    const statusBadge = root.querySelector('#trop-spin-status');
    const nowTitle = root.querySelector('#trop-now-title');
    const nowFeat = root.querySelector('#trop-now-feat');
    const playToggle = root.querySelector('#trop-vinyl-toggle');
    const tr = TROPICANA_DATA.tracks[activeTrackIdx];
    const l = TROPICANA_DATA.copy[getLang()] ? getLang() : 'pt';
    const c = TROPICANA_DATA.copy[l];

    if (deck) deck.classList.toggle('playing', isPlayingAudio);
    if (statusBadge) statusBadge.textContent = isPlayingAudio ? c.now_spinning : c.ready_spin;
    if (nowTitle && tr) nowTitle.textContent = `${tr.num} — ${tr.title}`;
    if (nowFeat && tr) nowFeat.textContent = `${tr.feat} • ${tr.duration}`;
    if (playToggle) {
      playToggle.innerHTML = isPlayingAudio ? '❚❚<span>PAUSE</span>' : '▶<span>PLAY</span>';
      playToggle.classList.toggle('is-active', isPlayingAudio);
    }

    root.querySelectorAll('.trop-track-row').forEach(row => {
      const i = Number(row.dataset.trackIdx);
      row.classList.toggle('active', i === activeTrackIdx);
      row.classList.toggle('playing', i === activeTrackIdx && isPlayingAudio);
      const btn = row.querySelector('.trop-track-btn');
      if (btn) btn.textContent = (i === activeTrackIdx && isPlayingAudio) ? '❚❚' : '▶';
    });
  }

  audioEl.addEventListener('ended', () => {
    const nextIdx = (activeTrackIdx + 1) % TROPICANA_DATA.tracks.length;
    playTrack(nextIdx, true);
  });

  audioEl.addEventListener('timeupdate', () => {
    const bar = root.querySelector('#trop-audio-progress');
    if (bar && audioEl.duration) {
      bar.style.width = `${(audioEl.currentTime / audioEl.duration) * 100}%`;
    }
    const counter = root.querySelector('#rtr-counter');
    if (counter) {
      const ticks = Math.floor(audioEl.currentTime * 12);
      counter.textContent = String(ticks).padStart(4, '0');
    }
  });

  function playTrack(idx, forcePlay = false) {
    const tr = TROPICANA_DATA.tracks[idx];
    if (!tr) return;
    stopVideos();
    if (!forcePlay && activeTrackIdx === idx && isPlayingAudio) {
      stopAudio(false);
      return;
    }
    const changed = activeTrackIdx !== idx;
    activeTrackIdx = idx;
    if (!audioEl.src || !audioEl.src.endsWith(tr.audio)) {
      audioEl.src = tr.audio;
    } else if (changed) {
      audioEl.currentTime = 0;
    }
    ensureAudioAnalyser();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    audioEl.play().then(() => {
      isPlayingAudio = true;
      updateDeckState();
      startVuLoop();
    }).catch(() => {
      isPlayingAudio = false;
      updateDeckState();
    });
  }

  function renderReelSvg(idPrefix) {
    return `
      <svg class="rtr-reel-svg" viewBox="0 0 220 220" aria-hidden="true">
        <defs>
          <radialGradient id="${idPrefix}-metal" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#f5f5f4" />
            <stop offset="28%" stop-color="#d4d4d8" />
            <stop offset="62%" stop-color="#8a8f98" />
            <stop offset="88%" stop-color="#52565e" />
            <stop offset="100%" stop-color="#2e3138" />
          </radialGradient>
          <radialGradient id="${idPrefix}-tape" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#1e1410" />
            <stop offset="72%" stop-color="#2b1a12" />
            <stop offset="88%" stop-color="#1a100b" />
            <stop offset="100%" stop-color="#0d0806" />
          </radialGradient>
          <linearGradient id="${idPrefix}-hub" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fafafa" />
            <stop offset="50%" stop-color="#a1a1aa" />
            <stop offset="100%" stop-color="#3f3f46" />
          </linearGradient>
          <mask id="${idPrefix}-flange-mask">
            <circle cx="110" cy="110" r="102" fill="#fff" />
            <!-- 3 classic 10.5" NAB teardrop cutouts -->
            <path d="M96,24 L124,24 L118,68 L102,68 Z" rx="6" fill="#000" />
            <path d="M96,24 L124,24 L118,68 L102,68 Z" fill="#000" transform="rotate(120 110 110)" />
            <path d="M96,24 L124,24 L118,68 L102,68 Z" fill="#000" transform="rotate(240 110 110)" />
          </mask>
        </defs>
        <!-- Dark brown magnetic tape pack visible behind cutouts -->
        <circle cx="110" cy="110" r="88" fill="url(#${idPrefix}-tape)" />
        <circle cx="110" cy="110" r="76" fill="none" stroke="rgba(255,220,190,0.06)" stroke-width="1" />
        <circle cx="110" cy="110" r="64" fill="none" stroke="rgba(255,220,190,0.05)" stroke-width="1" />
        <circle cx="110" cy="110" r="52" fill="none" stroke="rgba(255,220,190,0.06)" stroke-width="1" />
        <!-- Brushed aluminum NAB flange -->
        <circle cx="110" cy="110" r="102" fill="url(#${idPrefix}-metal)" mask="url(#${idPrefix}-flange-mask)" />
        <circle cx="110" cy="110" r="101.5" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" />
        <circle cx="110" cy="110" r="96" fill="none" stroke="rgba(0,0,0,0.28)" stroke-width="0.9" />
        <!-- Inner flange bolts -->
        <circle cx="110" cy="76" r="2.6" fill="#27272a" stroke="#e4e4e7" stroke-width="0.7" />
        <circle cx="139.4" cy="127" r="2.6" fill="#27272a" stroke="#e4e4e7" stroke-width="0.7" />
        <circle cx="80.6" cy="127" r="2.6" fill="#27272a" stroke="#e4e4e7" stroke-width="0.7" />
        <!-- NAB Center Adapter Hub -->
        <circle cx="110" cy="110" r="30" fill="#18181b" stroke="#71717a" stroke-width="1.5" />
        <circle cx="110" cy="110" r="22" fill="url(#${idPrefix}-hub)" />
        <circle cx="110" cy="110" r="9" fill="#18181b" />
        <circle cx="110" cy="110" r="4.2" fill="#e83619" />
        <!-- 3-prong trident spindle slots -->
        <rect x="108.5" y="96" width="3" height="8" rx="1" fill="#18181b" />
        <rect x="108.5" y="96" width="3" height="8" rx="1" fill="#18181b" transform="rotate(120 110 110)" />
        <rect x="108.5" y="96" width="3" height="8" rx="1" fill="#18181b" transform="rotate(240 110 110)" />
      </svg>
    `;
  }

  function render() {
    const lang = getLang();
    const l = TROPICANA_DATA.copy[lang] ? lang : 'pt';
    const c = TROPICANA_DATA.copy[l];
    const currentTrack = TROPICANA_DATA.tracks[activeTrackIdx];
    const epTracks = TROPICANA_DATA.tracks
      .map((tr, i) => ({ tr, i }))
      .filter(({ tr }) => tr.group !== 'remixes');
    const remixTracks = TROPICANA_DATA.tracks
      .map((tr, i) => ({ tr, i }))
      .filter(({ tr }) => tr.group === 'remixes');

    const renderTrackRow = ({ tr, i }) => `
      <button type="button" class="trop-track-row ${i === activeTrackIdx ? 'active' : ''} ${i === activeTrackIdx && isPlayingAudio ? 'playing' : ''}" data-track-idx="${i}">
        <span class="trop-track-side">${tr.num}</span>
        <span class="trop-track-main">
          <strong>${tr.title} <em>${tr.feat}</em></strong>
          <small>${tr['mood_' + l] || tr.mood_pt}</small>
        </span>
        <span class="trop-track-dur">${tr.duration}</span>
        <span class="trop-track-btn">${i === activeTrackIdx && isPlayingAudio ? '❚❚' : '▶'}</span>
      </button>
    `;

    root.innerHTML = `
      <div class="trop-backdrop" aria-hidden="true">
        <canvas class="trop-starfield-canvas" id="trop-starfield-canvas"></canvas>
      </div>

      <div class="trop-hero">
        <div class="container trop-hero-grid">
          <div class="trop-hero-copy">
            <span class="trop-eyebrow">${c.eyebrow}</span>
            <h1 class="trop-title trop-title-logo" aria-label="Discoteca Tropicana">
              <img
                src="assets/tropicana/logo-discoteca-tropicana.gif"
                alt="Discoteca Tropicana"
                class="trop-logo-gif"
                decoding="async"
              />
            </h1>
            <p class="trop-motto">${c.motto}</p>
            <p class="trop-lead">${c.lead}</p>
            <div class="trop-cta-row">
              <a href="#trop-films" class="trop-btn-primary" id="trop-jump-films">${c.cta_films}</a>
              <button type="button" class="trop-btn-ghost" id="trop-hero-spin">${c.cta_listen}</button>
            </div>
            <div class="trop-stats">
              <div><strong>${c.stat1[0]}</strong><span>${c.stat1[1]}</span></div>
              <div><strong>${c.stat2[0]}</strong><span>${c.stat2[1]}</span></div>
              <div><strong>${c.stat3[0]}</strong><span>${c.stat3[1]}</span></div>
            </div>
          </div>

          <div class="trop-hero-sleeve-stage" id="trop-hero-sleeve" role="button" tabindex="0" aria-label="${c.cta_listen}">
            <div class="trop-sleeve-vinyl">
              <img src="assets/tropicana/label-a.png" alt="Selva Discos Side A" />
            </div>
            <div class="trop-sleeve-front">
              <img src="assets/tropicana/capa-vinil-real.jpg" alt="Discoteca Tropicana 12 inch LP Cover" />
              <span class="trop-sleeve-shine" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="trop-band trop-films-band" id="trop-films">
        <div class="container">
          <div class="trop-sec-head">
            <span class="trop-kicker">${c.films_kicker}</span>
            <h2>${c.films_heading}</h2>
            <p class="trop-sec-sub">${c.films_sub}</p>
          </div>

          <div class="trop-films-grid">
            <article class="trop-film-card trop-film-featured">
              <div class="trop-film-stage">
                <video
                  id="trop-vid-carro"
                  class="trop-video"
                  controls
                  playsinline
                  preload="metadata"
                  poster="assets/tropicana/poster-carro-ze.jpg"
                >
                  <source src="assets/tropicana/filme-carro-ze.mp4" type="video/mp4" />
                </video>
              </div>
              <div class="trop-film-meta">
                <span class="trop-film-badge">${c.film1_badge}</span>
                <h3>${c.film1_title}</h3>
                <p>${c.film1_desc}</p>
                <button type="button" class="trop-btn-primary trop-play-vid-btn" data-vid="trop-vid-carro">${c.play_film}</button>
              </div>
            </article>

            <article class="trop-film-card">
              <div class="trop-film-stage">
                <video
                  id="trop-vid-comentarios"
                  class="trop-video"
                  controls
                  playsinline
                  preload="metadata"
                  poster="assets/tropicana/poster-comentarios.jpg"
                >
                  <source src="assets/tropicana/filme-comentarios.mp4" type="video/mp4" />
                </video>
              </div>
              <div class="trop-film-meta">
                <span class="trop-film-badge">${c.film2_badge}</span>
                <h3>${c.film2_title}</h3>
                <p>${c.film2_desc}</p>
                <button type="button" class="trop-btn-primary trop-play-vid-btn" data-vid="trop-vid-comentarios">${c.play_film}</button>
              </div>
            </article>
          </div>
        </div>
      </div>

      <div class="trop-band trop-vinyl-band" id="trop-vinyl">
        <div class="container">
          <div class="trop-sec-head">
            <span class="trop-kicker">${c.vinyl_kicker}</span>
            <h2>${c.vinyl_heading}</h2>
            <p class="trop-sec-sub">${c.vinyl_sub}</p>
          </div>

          <div class="trop-turntable-layout">
            <!-- REALISTIC ANALOG OPEN-REEL TAPE RECORDER (GRAVADOR DE ROLO) -->
            <div class="rtr-deck ${isPlayingAudio ? 'playing' : ''}" role="region" aria-label="Gravador de Rolo Analógico Discoteca Tropicana">
              <div class="rtr-chassis">
                <div class="rtr-top-strip">
                  <span class="rtr-brand-plate">TROPICANA <strong>R-24</strong></span>
                  <span class="rtr-spec-plate">15 IPS • 1/4" MASTER • STEREO</span>
                </div>

                <!-- Upper Reel Bay -->
                <div class="rtr-reel-bay">
                  <div class="rtr-reel rtr-reel-left">${renderReelSvg('rtrL')}</div>
                  <div class="rtr-reel rtr-reel-right">${renderReelSvg('rtrR')}</div>

                  <!-- Tape Path + Chrome Rollers + 3-Head Bridge -->
                  <svg class="rtr-tape-path-svg" viewBox="0 0 420 96" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    <!-- Magnetic oxide tape ribbon -->
                    <path d="M56,4 L36,44 L86,62 L334,62 L384,44 L364,4" fill="none" stroke="#2c1910" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M56,4 L36,44 L86,62 L334,62 L384,44 L364,4" fill="none" stroke="rgba(255,215,180,0.22)" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" />
                    <!-- Left tension roller -->
                    <circle cx="36" cy="44" r="10" fill="#27272a" stroke="#d4d4d8" stroke-width="2.5" />
                    <circle cx="36" cy="44" r="3" fill="#fafafa" />
                    <!-- Left guide post -->
                    <circle cx="86" cy="58" r="6" fill="#e4e4e7" stroke="#52525b" stroke-width="1.5" />
                    <!-- Right pinch roller (rubber) + steel capstan -->
                    <circle cx="334" cy="56" r="11" fill="#141416" stroke="#52525b" stroke-width="2" />
                    <circle cx="334" cy="56" r="4.2" fill="#a1a1aa" />
                    <circle cx="319" cy="64" r="3.4" fill="#f4f4f5" stroke="#3f3f46" stroke-width="1" />
                    <!-- Right tension roller -->
                    <circle cx="384" cy="44" r="10" fill="#27272a" stroke="#d4d4d8" stroke-width="2.5" />
                    <circle cx="384" cy="44" r="3" fill="#fafafa" />
                    <!-- Brushed Silver Head Block Cover -->
                    <rect x="132" y="34" width="156" height="44" rx="5" fill="#26282e" stroke="#71717a" stroke-width="1.4" />
                    <rect x="138" y="39" width="144" height="34" rx="3" fill="#18191d" />
                    <text x="210" y="53" text-anchor="middle" fill="#f6c453" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" letter-spacing="1.6">SELVA 024 • MASTER</text>
                    <text x="210" y="65" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="6.4" letter-spacing="1.2">ERASE • REC • REPRO</text>
                  </svg>
                </div>

                <!-- Lower Brushed Control Faceplate -->
                <div class="rtr-faceplate">
                  <div class="rtr-meters-row">
                    <div class="rtr-vu">
                      <div class="rtr-vu-glass">
                        <span class="rtr-vu-scale">-20 &nbsp; -10 &nbsp; -5 &nbsp; 0 &nbsp; <b>+3</b></span>
                        <span class="rtr-vu-label">VU • L</span>
                        <div class="rtr-vu-needle" id="rtr-needle-l"></div>
                        <div class="rtr-vu-pivot"></div>
                      </div>
                    </div>

                    <div class="rtr-center-bay">
                      <div class="rtr-counter-bezel">
                        <span class="rtr-counter-label">TAPE</span>
                        <span class="rtr-counter-digits" id="rtr-counter">0000</span>
                      </div>
                      <div class="rtr-leds">
                        <span class="rtr-led rtr-led-power on"><i></i>PWR</span>
                        <span class="rtr-led rtr-led-play"><i></i>RUN</span>
                      </div>
                    </div>

                    <div class="rtr-vu">
                      <div class="rtr-vu-glass">
                        <span class="rtr-vu-scale">-20 &nbsp; -10 &nbsp; -5 &nbsp; 0 &nbsp; <b>+3</b></span>
                        <span class="rtr-vu-label">VU • R</span>
                        <div class="rtr-vu-needle" id="rtr-needle-r"></div>
                        <div class="rtr-vu-pivot"></div>
                      </div>
                    </div>
                  </div>

                  <!-- Track Readout & Scrub Bar -->
                  <div class="rtr-readout">
                    <span class="trop-spin-pill" id="trop-spin-status">${isPlayingAudio ? c.now_spinning : c.ready_spin}</span>
                    <strong id="trop-now-title">${currentTrack.num} — ${currentTrack.title}</strong>
                    <span id="trop-now-feat">${currentTrack.feat} • ${currentTrack.duration}</span>
                    <div class="trop-progress-track" id="trop-progress-scrub" role="slider" aria-label="Progresso da faixa" tabindex="0">
                      <div class="trop-progress-fill" id="trop-audio-progress"></div>
                    </div>
                  </div>

                  <!-- Metallic Transport Keys -->
                  <div class="rtr-transport">
                    <button type="button" class="rtr-key" id="rtr-prev" aria-label="Faixa anterior">⏮<span>REW</span></button>
                    <button type="button" class="rtr-key rtr-key-play ${isPlayingAudio ? 'is-active' : ''}" id="trop-vinyl-toggle">${isPlayingAudio ? '❚❚<span>PAUSE</span>' : '▶<span>PLAY</span>'}</button>
                    <button type="button" class="rtr-key" id="rtr-stop" aria-label="Parar">■<span>STOP</span></button>
                    <button type="button" class="rtr-key" id="rtr-next" aria-label="Próxima faixa">⏭<span>FWD</span></button>
                  </div>
                </div>
              </div>
            </div>

            <!-- COMPLETE TRACKLIST: EP 12" + REMIXES EP -->
            <div class="trop-tracklist-col">
              <div class="trop-track-group">
                <div class="trop-track-group-head">
                  <img src="assets/tropicana/capa-vinil-real.jpg" alt="Discoteca Tropicana EP 12" class="trop-group-thumb" />
                  <span class="trop-group-kicker">${c.ep_group_label}</span>
                </div>
                <div class="trop-tracklist">
                  ${epTracks.map(renderTrackRow).join('')}
                </div>
              </div>

              <div class="trop-track-group trop-track-group-remixes">
                <div class="trop-track-group-head">
                  <img src="assets/tropicana/capa-remixes.jpg" alt="Discoteca Tropicana Remixes" class="trop-group-thumb" />
                  <span class="trop-group-kicker">${c.remixes_group_label}</span>
                </div>
                <div class="trop-tracklist">
                  ${remixTracks.map(renderTrackRow).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="trop-band trop-quotes-band">
        <div class="container">
          <div class="trop-sec-head">
            <span class="trop-kicker">${c.quotes_kicker}</span>
            <h2>${c.quotes_heading}</h2>
          </div>
          <div class="trop-quotes-grid">
            ${TROPICANA_DATA.quotes.map(q => `
              <blockquote class="trop-quote-card">
                <p>${q.text}</p>
                <footer>
                  <strong>${q.author}</strong>
                  <span>${q.outlet}</span>
                </footer>
              </blockquote>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="trop-band trop-liner-band">
        <div class="container trop-liner-stack">
          <div class="trop-liner-text trop-liner-two-cols">
            <p>${c.liner_p1}</p>
            <p>${c.liner_p2}</p>
            <p>${c.liner_p3}</p>
            <p>${c.liner_p4}</p>
          </div>
          <div class="trop-credits-card">
            <h3>${c.credits_title}</h3>
            <dl class="trop-credits-list trop-credits-grid">
              ${c.credits.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
            </dl>
          </div>
        </div>
      </div>

      <div class="trop-band trop-cta-band">
        <div class="container trop-cta-box">
          <h3>${c.cta_box_title}</h3>
          <a href="#contato" class="trop-btn-primary" id="trop-contact-cta">${c.cta_box_btn}</a>
        </div>
      </div>
    `;

    // Mount twinkling starfield canvas
    mountStarfield(root.querySelector('#trop-starfield-canvas'));

    // Bind scroll shortcuts
    const jumpFilms = root.querySelector('#trop-jump-films');
    if (jumpFilms) {
      jumpFilms.onclick = e => {
        e.preventDefault();
        const el = root.querySelector('#trop-films');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      };
    }
    const heroSpin = root.querySelector('#trop-hero-spin');
    const heroSleeve = root.querySelector('#trop-hero-sleeve');
    const triggerSpinScroll = () => {
      const el = root.querySelector('#trop-vinyl');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      if (!isPlayingAudio) playTrack(activeTrackIdx, true);
    };
    if (heroSpin) heroSpin.onclick = triggerSpinScroll;
    if (heroSleeve) {
      heroSleeve.onclick = triggerSpinScroll;
      heroSleeve.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerSpinScroll(); } };
    }

    // Bind video play buttons & mutual exclusion with audio
    root.querySelectorAll('.trop-play-vid-btn').forEach(btn => {
      btn.onclick = () => {
        const vid = root.querySelector(`#${btn.dataset.vid}`);
        if (!vid) return;
        stopAudio(false);
        root.querySelectorAll('video').forEach(other => {
          if (other !== vid && !other.paused) other.pause();
        });
        vid.play().catch(() => {});
      };
    });
    root.querySelectorAll('video').forEach(vid => {
      vid.addEventListener('play', () => {
        stopAudio(false);
        root.querySelectorAll('video').forEach(other => {
          if (other !== vid && !other.paused) other.pause();
        });
      });
    });

    // Bind open-reel tape recorder controls
    const playBtn = root.querySelector('#trop-vinyl-toggle');
    const stopBtn = root.querySelector('#rtr-stop');
    const prevBtn = root.querySelector('#rtr-prev');
    const nextBtn = root.querySelector('#rtr-next');
    const scrubTrack = root.querySelector('#trop-progress-scrub');

    if (playBtn) playBtn.onclick = () => playTrack(activeTrackIdx);
    if (stopBtn) stopBtn.onclick = () => stopAudio(true);
    if (prevBtn) {
      prevBtn.onclick = () => {
        const prevIdx = (activeTrackIdx - 1 + TROPICANA_DATA.tracks.length) % TROPICANA_DATA.tracks.length;
        playTrack(prevIdx, true);
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        const nextIdx = (activeTrackIdx + 1) % TROPICANA_DATA.tracks.length;
        playTrack(nextIdx, true);
      };
    }
    if (scrubTrack) {
      scrubTrack.onclick = e => {
        if (!audioEl.duration) return;
        const rect = scrubTrack.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        audioEl.currentTime = ratio * audioEl.duration;
      };
    }
    root.querySelectorAll('[data-track-idx]').forEach(row => {
      row.onclick = () => playTrack(Number(row.dataset.trackIdx));
    });

    // Contact CTA
    const contactCta = root.querySelector('#trop-contact-cta');
    if (contactCta && onNavigate) {
      contactCta.onclick = e => {
        e.preventDefault();
        onNavigate('contato');
      };
    }
  }

  render();

  return {
    refreshLang() {
      render();
    },
    pauseMedia() {
      stopAudio(false);
      stopVideos();
    }
  };
};

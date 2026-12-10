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
    }
  ],
  remixes: [
    {
      title: 'Não Pode Acabar (Gabto & Millos Kaiser Remix)',
      tag: 'REMIXES EP • SELVA DISCOS'
    },
    {
      title: 'Tobina (Voilaaa Remix — Vox & Instrumental)',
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
        desc: 'O vermelho-laranja incandescente de Renato Binder recortando palmeiras, selva, onças e flares de globo espelhado dentro da tipografia psicodélica.'
      },
      en: {
        tag: '12" SLEEVE • PHYSICAL EDITION',
        title: 'Discoteca Tropicana — 12" LP in the Crates',
        desc: 'Renato Binder’s blazing vermilion jacket framing palms, jungle wildlife and disco star-flares inside custom psychedelic cutout lettering.'
      },
      es: {
        tag: 'PORTADA 12" • EDICIÓN FÍSICA',
        title: 'Discoteca Tropicana — LP 12" en la Batea',
        desc: 'El rojo-naranja vibrante de Renato Binder recortando palmeras, selva y destellos de bola de espejos dentro de la tipografía psicodélica.'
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
      cta_listen: 'OUVIR O VINIL 12" ▶',
      stat1: ['SELVA 024', 'Vinil 12" & Digital'],
      stat2: ['4 FAIXAS + REMIXES', 'Disco, Carimbó & Soukous'],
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
      vinyl_kicker: '02 // LADO A & LADO B • OUÇA OS TRECHOS DO 12"',
      vinyl_heading: 'GIRE O VINIL NA VITROLA',
      vinyl_sub: 'Clique em qualquer faixa do EP para girar o disco com o selo original da Selva Discos e ouvir a prévia de 30 segundos diretamente aqui.',
      now_spinning: 'TOCANDO NO PRATO',
      ready_spin: 'PRONTO PARA GIRAR',
      spin_hint: 'Selecione uma faixa ao lado para colocar a agulha no disco.',
      remixes_label: 'TAMBÉM NOS REMIXES',
      art_kicker: '03 // DIREÇÃO DE ARTE POR RENATO BINDER',
      art_heading: 'EXPLORE AS ARTES DO DISCO',
      art_sub: 'Clique em qualquer peça para abrir em tela cheia e observar cada detalhe — da capa física em vermelho-laranja ao encarte bilíngue, rótulos de vinil e arte psicodélica dos Remixes.',
      zoom_hint: 'AMPLIAR ARTE ↗',
      quotes_kicker: '03 // NAS PISTAS E RÁDIOS DO MUNDO',
      quotes_heading: 'O QUE OS DJS ESTÃO FALANDO',
      liner_kicker: '04 // ENCARTE OFICIAL & FICHA TÉCNICA',
      liner_heading: 'TEXTO DA CONTRACAPA & CRÉDITOS',
      liner_p1: 'Discoteca Tropicana é uma ode à natureza multicultural da música brasileira e aos diferentes ritmos e sotaques fiéis à matriz tropical-africana (daí o nome). É um projeto que nasceu como forma de resistência — um grito de guerra pela vida na pista de dança. “A festa não pode acabar!” era o lema.',
      liner_p2: 'Nascida da inquietude dos amigos Kiko Costato e Zé Nigro, a Discoteca Tropicana comunga da discoteca brasileira e faz uso de ritmos afro-caribenhos (como o carimbó e o soukous) para temperar seu repertório. Kiko, DJ e enfant terrible do audiovisual brasileiro, é a usina de desejos; Zé, produtor musical que já tem 2 prêmios Grammy na galeria, é o corpo-motor que materializou as ideias em estúdio.',
      liner_p3: 'Este disco apresenta temas que vão do glamour da noite e dos maneirismos do queer (“Corpos Celestes”) ao forte sabor amazônico de “Corpo Treme” num mesmo lado, exatamente para ressaltar a miríade de visões do Brasil. Do outro, temos um exemplo da miscigenação particular brasileira, com a guitarra típica do Congo escoltada por percussão e backing vocals bem brasileiros (“Tobina”). Por fim, a faixa-tema (“Não Pode Acabar”), com uma batida crua, urbana, e um refrão irresistível que fecha este disco com uma descarga de energia.',
      credits_title: 'FICHA TÉCNICA COMPLETA (SELVA 024)',
      credits: [
        ['Produção', 'Zé Nigro'],
        ['Co-produção & Produção Executiva', 'Kiko Costato'],
        ['Produção Executiva Associada', 'Augusto Olivani'],
        ['Gravação', 'Zé Nigro • Estúdio Navegantes (São Paulo, Brasil)'],
        ['Mixagem', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Masterização', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Direção de Arte & Design', 'Renato Binder'],
        ['Selo', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: 'SHOWS, LICENCIAMENTO, SYNC & IMPRENSA',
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
      cta_listen: 'SPIN THE 12" VINYL ▶',
      stat1: ['SELVA 024', '12" Vinyl & Digital'],
      stat2: ['4 TRACKS + REMIXES', 'Disco, Carimbó & Soukous'],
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
      vinyl_kicker: '02 // SIDE A & SIDE B • LISTEN TO THE 12" PREVIEWS',
      vinyl_heading: 'SPIN THE VINYL ON DECK',
      vinyl_sub: 'Click any track on the EP to spin the record with the original Selva Discos center label and audition a 30-second preview right here.',
      now_spinning: 'NOW SPINNING',
      ready_spin: 'READY TO SPIN',
      spin_hint: 'Select a track to drop the needle onto the groove.',
      remixes_label: 'ALSO IN THE REMIXES',
      art_kicker: '03 // ART DIRECTION BY RENATO BINDER',
      art_heading: 'EXPLORE THE ALBUM ARTWORK',
      art_sub: 'Click any piece to inspect fullscreen — from the physical vermilion 12" sleeve to the bilingual gatefold, center labels and psychedelic Remixes cover.',
      zoom_hint: 'INSPECT ARTWORK ↗',
      quotes_kicker: '03 // ON DANCEFLOORS & RADIO WORLDWIDE',
      quotes_heading: 'INTERNATIONAL DJ FEEDBACK',
      liner_kicker: '04 // OFFICIAL LINER NOTES & CREDITS',
      liner_heading: 'BACK COVER LINER NOTES & CREDITS',
      liner_p1: 'Discoteca Tropicana is an ode to the multicultural nature of Brazilian music and to the diverse rhythms and accents rooted in its tropical-African heritage (hence the name). It is a project that began as a form of resistance — a rallying cry for life on the dance floor. “The party must never end!” was the motto.',
      liner_p2: 'Born out of the restlessness of friends Kiko Costato and Zé Nigro, Discoteca Tropicana draws on Brazilian disco and uses Afro-Caribbean rhythms (such as carimbó and soukous) to spice up its repertoire. Kiko, DJ and enfant terrible of the Brazilian audiovisual scene, is the driving force behind the project; Zé, a music producer with two Grammy Awards to his name, brought the ideas to life in the studio.',
      liner_p3: 'This album features tracks ranging from the glamour of the night and queer sensibilities (“Corpos Celestes”) to the strong Amazonian flavour of “Corpo Treme” on one side, precisely to highlight the myriad visions of Brazil. On the other side, “Tobina” fuses Congolese soukous guitar with Brazilian percussion and vocals, before the title track “Não Pode Acabar” closes the EP with a raw urban beat and an irresistible chorus.',
      credits_title: 'FULL STUDIO CREDITS (SELVA 024)',
      credits: [
        ['Produced by', 'Zé Nigro'],
        ['Co-produced & Executive Producer', 'Kiko Costato'],
        ['Associate Executive Producer', 'Augusto Olivani'],
        ['Recorded by', 'Zé Nigro • Estúdio Navegantes (São Paulo, Brazil)'],
        ['Mixed by', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Mastered by', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Art Direction & Design', 'Renato Binder'],
        ['Label', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: 'BOOKINGS, SYNC, LICENSING & PRESS',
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
      cta_listen: 'ESCUCHAR EL VINILO 12" ▶',
      stat1: ['SELVA 024', 'Vinilo 12" y Digital'],
      stat2: ['4 TEMAS + REMIXES', 'Disco, Carimbó y Soukous'],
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
      vinyl_kicker: '02 // LADO A Y LADO B • ESCUCHA EL 12"',
      vinyl_heading: 'GIRA EL VINILO EN EL PLATO',
      vinyl_sub: 'Haz clic en cualquier pista del EP para girar el disco con la etiqueta original de Selva Discos y escuchar un adelanto de 30 segundos.',
      now_spinning: 'SONANDO EN EL PLATO',
      ready_spin: 'LISTO PARA GIRAR',
      spin_hint: 'Selecciona una pista para bajar la aguja al surco.',
      remixes_label: 'TAMBIÉN EN LOS REMIXES',
      art_kicker: '03 // DIRECCIÓN DE ARTE POR RENATO BINDER',
      art_heading: 'EXPLORA LAS ARTES DEL DISCO',
      art_sub: 'Haz clic en cualquier pieza para verla en pantalla completa — desde la portada física 12" hasta la contraportada bilingüe y la edición Remixes.',
      zoom_hint: 'AMPLIAR ARTE ↗',
      quotes_kicker: '03 // EN PISTAS Y RADIOS DEL MUNDO',
      quotes_heading: 'QUÉ DICEN LOS DJS',
      liner_kicker: '04 // TEXTO OFICIAL Y CRÉDITOS',
      liner_heading: 'CONTRAPORTADA Y FICHA TÉCNICA',
      liner_p1: 'Discoteca Tropicana es una oda a la naturaleza multicultural de la música brasileña y a sus diferentes ritmos y acentos de matriz tropical-africana. Un proyecto que nació como forma de resistencia y celebración de la vida en la pista de baile.',
      liner_p2: 'Creada por los amigos Kiko Costato y Zé Nigro, combina la discoteca brasileña con ritmos afro-caribeños como el carimbó y el soukous. Kiko es la usina creativa audiovisual y DJ; Zé, productor ganador de dos premios Grammy, dio cuerpo sonoro a cada tema en estudio.',
      liner_p3: 'El EP recorre desde el glamour nocturno de “Corpos Celestes” y el sabor amazónico de “Corpo Treme” hasta la guitarra congoleña de “Tobina” y el himno urbano “Não Pode Acabar”.',
      credits_title: 'FICHA TÉCNICA COMPLETA (SELVA 024)',
      credits: [
        ['Producción', 'Zé Nigro'],
        ['Co-producción y Producción Ejecutiva', 'Kiko Costato'],
        ['Producción Ejecutiva Asociada', 'Augusto Olivani'],
        ['Grabación', 'Zé Nigro • Estúdio Navegantes (São Paulo)'],
        ['Mezcla', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Masterización', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Dirección de Arte y Diseño', 'Renato Binder'],
        ['Sello', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: 'SHOWS, LICENCIAMIENTO, SYNC Y PRENSA',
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
      cta_listen: 'ÉCOUTER LE VINYLE 12" ▶',
      stat1: ['SELVA 024', 'Vinyle 12" & Digital'],
      stat2: ['4 TITRES + REMIXES', 'Disco, Carimbó & Soukous'],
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
      vinyl_kicker: '02 // FACE A & FACE B • ÉCOUTER LE 12"',
      vinyl_heading: 'FAITES TOURNER LE VINYLE',
      vinyl_sub: 'Cliquez sur n’importe quel titre de l’EP pour lancer le disque avec son macaron Selva Discos et écouter un extrait de 30 secondes.',
      now_spinning: 'EN LECTURE',
      ready_spin: 'PRÊT À TOURNER',
      spin_hint: 'Sélectionnez un titre pour poser le diamant sur le sillon.',
      remixes_label: 'AUSSI DANS LES REMIXES',
      art_kicker: '03 // DIRECTION ARTISTIQUE PAR RENATO BINDER',
      art_heading: 'EXPLORER LES VISUELS DU DISQUE',
      art_sub: 'Cliquez sur une pièce pour l’afficher en plein écran — de la pochette vermillon 12" au verso bilingue et à l’édition Remixes.',
      zoom_hint: 'AGRANDIR ↗',
      quotes_kicker: '03 // SUR LES PISTES ET RADIOS DU MONDE',
      quotes_heading: 'CE QUE DISENT LES DJS',
      liner_kicker: '04 // NOTES DE POCHETTE & CRÉDITS',
      liner_heading: 'NOTES DE POCHETTE & FICHE TECHNIQUE',
      liner_p1: 'Discoteca Tropicana est une ode à la richesse multiculturelle de la musique brésilienne et aux rythmes et accents de sa matrice tropical-africaine. Un projet né comme un geste de résistance — un hymne à la vie sur le dancefloor. « La fête ne doit jamais finir ! » en est la devise.',
      liner_p2: 'Créée par les amis Kiko Costato et Zé Nigro, Discoteca Tropicana puise dans le disco brésilien et l’épice de rythmes afro-caribéens tels que le carimbó et le soukous. Kiko, DJ et enfant terrible de l’audiovisuel brésilien, impulse l’élan créatif ; Zé, producteur récompensé par deux Grammy Awards, donne corps au son en studio.',
      liner_p3: 'L’EP navigue entre le glamour nocturne de « Corpos Celestes » et la chaleur amazonienne de « Corpo Treme » sur la face A, puis la guitare soukous congolaise de « Tobina » et l’hymne urbain « Não Pode Acabar » sur la face B.',
      credits_title: 'CRÉDITS STUDIO COMPLETS (SELVA 024)',
      credits: [
        ['Production', 'Zé Nigro'],
        ['Co-production & Production Exécutive', 'Kiko Costato'],
        ['Production Exécutive Associée', 'Augusto Olivani'],
        ['Enregistrement', 'Zé Nigro • Estúdio Navegantes (São Paulo, Brésil)'],
        ['Mixage', 'Otavio Carvalho • Submarino Fantástico (São Paulo)'],
        ['Mastering', 'Felipe Tichauer • RedTraxx (Miami, USA)'],
        ['Direction Artistique & Design', 'Renato Binder'],
        ['Label', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: 'SHOWS, LICENCES, SYNC & PRESSE',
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
      cta_listen: '12インチ盤を試聴 ▶',
      stat1: ['SELVA 024', '12インチ盤＆デジタル'],
      stat2: ['4曲＋リミックス', 'ディスコ・カリンボー・スークース'],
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
      vinyl_kicker: '02 // SIDE A & SIDE B • 12インチ試聴',
      vinyl_heading: 'ターンテーブルで試聴する',
      vinyl_sub: 'EPの各トラックをクリックすると、Selva Discosのオリジナル・センターラベル付きレコードが回転し、30秒のプレビューを試聴できます。',
      now_spinning: '再生中',
      ready_spin: 'スタンバイ',
      spin_hint: 'トラックを選んで針を落としてください。',
      remixes_label: 'リミックス収録曲',
      art_kicker: '03 // アートディレクション：RENATO BINDER',
      art_heading: 'アルバム・アートワーク',
      art_sub: '各アートワークをクリックすると全画面で拡大表示できます。鮮やかな朱色の12インチジャケットからバイリンガル解説、リミックス盤まで。',
      zoom_hint: '拡大表示 ↗',
      quotes_kicker: '03 // 世界中のフロアとラジオから',
      quotes_heading: '海外DJのフィードバック',
      liner_kicker: '04 // ライナーノーツ＆クレジット',
      liner_heading: '裏ジャケット解説＆クレジット',
      liner_p1: 'Discoteca Tropicanaは、ブラジル音楽の多文化的な本質と、トロピカル・アフリカンに由来する多彩なリズムとアクセントへの賛歌です。抵抗の表現として、そしてダンスフロアで生きる喜びを叫ぶプロジェクトとして誕生しました。モットーは「パーティーは終われない！」。',
      liner_p2: '友人同士のKiko CostatoとZé Nigroの探究心から生まれ、ブラジリアン・ディスコを軸にカリンボーやスークースといったアフロ・カリビアン／アフリカン・リズムを融合。ブラジル映像界の異端児にしてDJのKikoが推進力となり、グラミー賞を2度受賞した音楽プロデューサーZéがスタジオで音像を完成させました。',
      liner_p3: 'A面は夜のグラマーが漂う「Corpos Celestes」とアマゾンの熱気を帯びた「Corpo Treme」。B面はコンゴのスークース・ギターとブラジル打楽器が交錯する「Tobina」、そして無骨な都会のビートで締めくくる表題曲「Não Pode Acabar」を収録。',
      credits_title: 'スタジオ・クレジット (SELVA 024)',
      credits: [
        ['プロデュース', 'Zé Nigro'],
        ['共同プロデュース＆エグゼクティブ・プロデューサー', 'Kiko Costato'],
        ['アソシエイト・エグゼクティブ・プロデューサー', 'Augusto Olivani'],
        ['録音', 'Zé Nigro • Estúdio Navegantes（ブラジル・サンパウロ）'],
        ['ミキシング', 'Otavio Carvalho • Submarino Fantástico（サンパウロ）'],
        ['マスタリング', 'Felipe Tichauer • RedTraxx（アメリカ・マイアミ）'],
        ['アートディレクション＆デザイン', 'Renato Binder'],
        ['レーベル', 'Selva Discos (SELVA 024 • Made in the EU)']
      ],
      cta_box_kicker: '出演依頼・ライセンス・SYNC・プレス',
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

  function stopAudio() {
    if (!audioEl.paused) audioEl.pause();
    isPlayingAudio = false;
    updateTurntableState();
  }

  function stopVideos() {
    root.querySelectorAll('video').forEach(v => {
      if (!v.paused) v.pause();
    });
  }

  function updateTurntableState() {
    const disc = root.querySelector('.trop-vinyl-disc');
    const arm = root.querySelector('.trop-tonearm');
    const statusBadge = root.querySelector('#trop-spin-status');
    const nowTitle = root.querySelector('#trop-now-title');
    const nowFeat = root.querySelector('#trop-now-feat');
    const playToggle = root.querySelector('#trop-vinyl-toggle');
    const tr = TROPICANA_DATA.tracks[activeTrackIdx];
    const l = TROPICANA_DATA.copy[getLang()] ? getLang() : 'pt';
    const c = TROPICANA_DATA.copy[l];

    if (disc) disc.classList.toggle('spinning', isPlayingAudio);
    if (arm) arm.classList.toggle('engaged', isPlayingAudio);
    if (statusBadge) statusBadge.textContent = isPlayingAudio ? c.now_spinning : c.ready_spin;
    if (nowTitle && tr) nowTitle.textContent = `${tr.num} — ${tr.title}`;
    if (nowFeat && tr) nowFeat.textContent = `${tr.feat} • ${tr.duration}`;
    if (playToggle) playToggle.textContent = isPlayingAudio ? '❚❚ PAUSE' : '▶ PLAY';

    root.querySelectorAll('.trop-track-row').forEach((row, i) => {
      row.classList.toggle('active', i === activeTrackIdx);
      row.classList.toggle('playing', i === activeTrackIdx && isPlayingAudio);
      const btn = row.querySelector('.trop-track-btn');
      if (btn) btn.textContent = (i === activeTrackIdx && isPlayingAudio) ? '❚❚' : '▶';
    });
  }

  audioEl.addEventListener('ended', () => {
    isPlayingAudio = false;
    updateTurntableState();
  });

  audioEl.addEventListener('timeupdate', () => {
    const bar = root.querySelector('#trop-audio-progress');
    if (bar && audioEl.duration) {
      bar.style.width = `${(audioEl.currentTime / audioEl.duration) * 100}%`;
    }
  });

  function playTrack(idx) {
    const tr = TROPICANA_DATA.tracks[idx];
    if (!tr) return;
    stopVideos();
    if (activeTrackIdx === idx && isPlayingAudio) {
      stopAudio();
      return;
    }
    activeTrackIdx = idx;
    if (!audioEl.src || !audioEl.src.endsWith(tr.audio)) {
      audioEl.src = tr.audio;
    }
    audioEl.play().then(() => {
      isPlayingAudio = true;
      updateTurntableState();
    }).catch(() => {
      isPlayingAudio = false;
      updateTurntableState();
    });
  }

  function render() {
    const lang = getLang();
    const l = TROPICANA_DATA.copy[lang] ? lang : 'pt';
    const c = TROPICANA_DATA.copy[l];
    const currentTrack = TROPICANA_DATA.tracks[activeTrackIdx];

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
            <div class="trop-deck-card">
              <div class="trop-platter">
                <div class="trop-vinyl-disc ${isPlayingAudio ? 'spinning' : ''}">
                  <div class="trop-vinyl-grooves"></div>
                  <div class="trop-vinyl-label">
                    <img src="assets/tropicana/label-a.png" alt="Selva Discos 024" />
                  </div>
                  <div class="trop-vinyl-spindle"></div>
                </div>
                <div class="trop-tonearm ${isPlayingAudio ? 'engaged' : ''}" aria-hidden="true"></div>
              </div>
              <div class="trop-deck-readout">
                <span class="trop-spin-pill" id="trop-spin-status">${isPlayingAudio ? c.now_spinning : c.ready_spin}</span>
                <strong id="trop-now-title">${currentTrack.num} — ${currentTrack.title}</strong>
                <span id="trop-now-feat">${currentTrack.feat} • ${currentTrack.duration}</span>
                <div class="trop-progress-track"><div class="trop-progress-fill" id="trop-audio-progress"></div></div>
                <button type="button" class="trop-btn-primary" id="trop-vinyl-toggle">${isPlayingAudio ? '❚❚ PAUSE' : '▶ PLAY'}</button>
              </div>
            </div>

            <div class="trop-tracklist-col">
              <div class="trop-tracklist">
                ${TROPICANA_DATA.tracks.map((tr, i) => `
                  <button type="button" class="trop-track-row ${i === activeTrackIdx ? 'active' : ''} ${i === activeTrackIdx && isPlayingAudio ? 'playing' : ''}" data-track-idx="${i}">
                    <span class="trop-track-side">${tr.num}</span>
                    <span class="trop-track-main">
                      <strong>${tr.title} <em>${tr.feat}</em></strong>
                      <small>${tr['mood_' + l] || tr.mood_pt}</small>
                    </span>
                    <span class="trop-track-dur">${tr.duration}</span>
                    <span class="trop-track-btn">${i === activeTrackIdx && isPlayingAudio ? '❚❚' : '▶'}</span>
                  </button>
                `).join('')}
              </div>

              <div class="trop-remixes-strip">
                <img src="assets/tropicana/capa-remixes.jpg" alt="Discoteca Tropicana Remixes" class="trop-remixes-thumb" />
                <div>
                  <span class="trop-remixes-kicker">${c.remixes_label}</span>
                  ${TROPICANA_DATA.remixes.map(r => `<div class="trop-remix-item"><strong>${r.title}</strong></div>`).join('')}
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
        <div class="container trop-liner-grid">
          <div class="trop-liner-text">
            <span class="trop-kicker">${c.liner_kicker}</span>
            <h2>${c.liner_heading}</h2>
            <p>${c.liner_p1}</p>
            <p>${c.liner_p2}</p>
            <p>${c.liner_p3}</p>
          </div>
          <div class="trop-credits-card">
            <h3>${c.credits_title}</h3>
            <dl class="trop-credits-list">
              ${c.credits.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
            </dl>
          </div>
        </div>
      </div>

      <div class="trop-band trop-cta-band">
        <div class="container trop-cta-box">
          <div>
            <span class="trop-kicker">${c.cta_box_kicker}</span>
            <h3>${c.cta_box_title}</h3>
            ${c.cta_box_desc ? `<p>${c.cta_box_desc}</p>` : ''}
          </div>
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
      if (!isPlayingAudio) playTrack(activeTrackIdx);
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
        stopAudio();
        root.querySelectorAll('video').forEach(other => {
          if (other !== vid && !other.paused) other.pause();
        });
        vid.play().catch(() => {});
      };
    });
    root.querySelectorAll('video').forEach(vid => {
      vid.addEventListener('play', () => {
        stopAudio();
        root.querySelectorAll('video').forEach(other => {
          if (other !== vid && !other.paused) other.pause();
        });
      });
    });

    // Bind turntable controls
    const vinylToggle = root.querySelector('#trop-vinyl-toggle');
    if (vinylToggle) vinylToggle.onclick = () => playTrack(activeTrackIdx);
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
      stopAudio();
      stopVideos();
    }
  };
};

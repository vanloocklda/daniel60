/* ------------------------------------------------------------------
   TODOS OS TEXTOS DO SITE. Para mudar uma frase, muda-a aqui, nas
   quatro línguas: pt, en, de, it.
   ------------------------------------------------------------------ */

window.FESTA = {
  dia: '2027-08-21',
  // Coluna das horas no painel de partidas (até 8 letras). A primeira hora comanda a contagem decrescente.
  horas: ['12:30', '13:30', 'OPEN BAR', 'DELAYED'],
  hoteis: [
    { nome: 'TRYP Leiria', morada: ['R. do Arrabalde da Ponte', '2415-520 Leiria'], site: 'https://www.trypleiria.com/' },
    { nome: 'B&B HOTEL Leiria Fátima', morada: ['R. Carlos Leonel Sousa Caiado', '2400-449 Leiria'], site: 'https://www.hotel-bb.com/pt/hotel/leiria' }
  ],
  // Polaroids: por agora vazias. Para pôr uma fotografia, guarda-a na pasta img e escreve o nome aqui.
  // Exemplo: { foto: 'img/foto1.jpg', legenda: 'Leiria, 1985' }
  fotos: [
    { foto: '', legenda: '' },
    { foto: '', legenda: '' },
    { foto: '', legenda: '' },
    { foto: '', legenda: '' },
    { foto: '', legenda: '' }
  ]
};

window.TEXTOS = {

pt: {
  date1: 'Sábado', date2: '21 de agosto de 2027', what: 'Almoço e festa', adults: 'Só para adultos',
  press: 'Carrega no disco', play: 'Pôr o disco a tocar', stop: 'Parar o disco',
  down: 'Ver mais em baixo', rsvpBtn: 'Confirmar presença', rsvpBy: 'até 21 de junho', deadline: 'Responde até 21 de junho de 2027',

  boardTitle: 'Horários', left: 'Faltam', days: 'dias', hours: 'horas', mins: 'min', secs: 'seg',
  rows: ['CHECK-IN', 'ALMOÇO', 'FESTA', 'IR PARA CASA'],
  today: 'É hoje!', over: 'Que festa!',
  newsTitle: 'Última hora',
  news: [], // para dar uma novidade: [['Março de 2027', 'Texto da novidade.']]

  routesTitle: 'Todos os caminhos vão dar a Leiria',
  legs: ['Vens de longe? Primeiro, levanta voo.', 'Aterra em Lisboa ou no Porto.', 'O resto faz-se por estrada. De preferência, num W124.', 'Chegaste. Estou à tua espera.'],
  odo: 'km do Uruguai à festa',
  countries: { us: 'EUA', uk: 'Reino Unido', de: 'Alemanha', it: 'Itália', nl: 'Países Baixos', hu: 'Hungria', uy: 'Uruguai' },
  air: 'De avião', airP: 'Os aeroportos mais próximos são Lisboa (150 km) e Porto (190 km).',
  bus: 'De autocarro', busP: 'Há autocarros todos os dias de Lisboa e do Porto para Leiria.',
  car: 'De carro', carP: 'A morada segue o mais tardar 30 dias antes da festa. Os Mercedes ficam à sombra. Os outros, logo se vê.',
  sleep: 'Onde dormir', sleepP: 'Agosto é época alta. Se vens de fora, marca cedo. Se precisares de ajuda, diz-me na resposta.',
  hotels: 'Ver o hotel',

  crateTitle: 'Uma pequena amostra de 60 anos em discos',
  crateP: 'Os discos que me acompanharam, de 1967 até hoje. Escolhe uma década ou passa um a um.',
  e67: '1967', e70: 'Anos 70', e80: 'Anos 80', e90: 'Anos 90', e00: '2010+', listen: 'Ouvir no Spotify',
  prev: 'Disco anterior', next: 'Disco seguinte',

  photosTitle: 'Tens fotografias nossas?',
  photosP: 'Quanto mais antigas, melhor. Quanto piores, melhor ainda. Manda-mas pelo WhatsApp, e as que puderem ser vistas em público aparecem aqui.',
  photosBtn: 'Enviar fotos pelo WhatsApp',
  photosMsg: 'Olá Daniel! Encontrei umas fotografias antigas nossas. Aqui vão:',

  rsvpTitle: 'Vens à festa?',
  rsvpP: 'Responde aqui e carrega no botão. O WhatsApp abre com tudo escrito: escolhe o meu contacto e envia.',
  fName: 'Quem responde?', fSat: 'Sábado, 21 de agosto: almoço e festa',
  yes: 'Vou', no: 'Não posso', maybe: 'Ainda não sei',
  fWith: 'Nome da {i}.ª pessoa', fCount: 'Quantas pessoas vêm contigo?', less: 'Menos uma pessoa', more: 'Mais uma pessoa',
  fStay: 'Precisas de ajuda com o alojamento?', sYes: 'Sim', sNo: 'Não',
  fDiet: 'Alergias ou restrições alimentares', fDietPh: 'Se não houver, deixa em branco',
  fSongs: 'Três músicas que não podem faltar', fSongPh: 'Artista e título', songsHint: 'Pelo menos uma é obrigatória. O house tem Via Verde.',
  fMsg: 'Uma mensagem para mim',
  preview: 'O que vou receber', send: 'Enviar pelo WhatsApp', copy: 'Copiar a resposta', copied: 'Resposta copiada',
  errName: 'Escreve o teu nome.', errSat: 'Escolhe se vens no sábado.', errWith: 'Falta o nome desta pessoa.', errSongs: 'Escolhe pelo menos uma música.',
  after: 'A resposta só chega depois de carregares em enviar no WhatsApp. Se mudares de ideias, responde outra vez: conta a última.',
  m: { hi: 'Olá Daniel! Resposta de {n}:', sat: 'Sábado, 21 de agosto', yes: 'vamos! ({c})', yes1: 'vou!', no: 'não dá', maybe: 'ainda não sei', people: 'pessoas', with: 'Comigo', stay: 'Preciso de ajuda com o alojamento.', diet: 'Alergias/restrições', songs: 'Músicas' },

  cal: 'Juntar ao calendário', gcal: 'Google Calendar', calTitle: 'Daniel 60. Still Playing.'
},

en: {
  date1: 'Saturday', date2: '21 August 2027', what: 'Lunch and party', adults: 'Adults only',
  press: 'Press the record', play: 'Play the record', stop: 'Stop the record',
  down: 'See more below', rsvpBtn: 'Send your RSVP', rsvpBy: 'by 21 June', deadline: 'Please reply by 21 June 2027',

  boardTitle: 'Timetable', left: 'Time to party', days: 'days', hours: 'hours', mins: 'min', secs: 'sec',
  rows: ['CHECK-IN', 'LUNCH', 'PARTY', 'GOING HOME'],
  today: 'It’s today!', over: 'What a party!',
  newsTitle: 'Just in',
  news: [], // para dar uma novidade: [['Março de 2027', 'Texto da novidade.']]

  routesTitle: 'All roads lead to Leiria',
  legs: ['Coming from afar? First, take off.', 'Land in Lisbon or Porto.', 'The rest is by road. Preferably in a W124.', 'You made it. I’ve been expecting you.'],
  odo: 'km from Uruguay to the party',
  countries: { us: 'USA', uk: 'UK', de: 'Germany', it: 'Italy', nl: 'Netherlands', hu: 'Hungary', uy: 'Uruguay' },
  air: 'By plane', airP: 'The closest airports are Lisbon (150 km) and Porto (190 km).',
  bus: 'By coach', busP: 'Coaches run every day from both Lisbon and Porto to Leiria.',
  car: 'By car', carP: 'The address will follow no later than 30 days before the party. Mercedes get the shade. Everyone else, we’ll see.',
  sleep: 'Where to stay', sleepP: 'August is high season, so book early if you’re travelling. If you need help, tell me in your RSVP.',
  hotels: 'See the hotel',

  crateTitle: 'A small sample of 60 years on record',
  crateP: 'The records that kept me company, from 1967 until now. Pick a decade or flip through one by one.',
  e67: '1967', e70: '’70s', e80: '’80s', e90: '’90s', e00: '2010+', listen: 'Listen on Spotify',
  prev: 'Previous record', next: 'Next record',

  photosTitle: 'Got any photos of us?',
  photosP: 'The older the better. The worse, better still. Send them on WhatsApp, and the ones fit for public viewing will appear here.',
  photosBtn: 'Send photos on WhatsApp',
  photosMsg: 'Hi Daniel! I found some old photos of us. Here they are:',

  rsvpTitle: 'Are you coming?',
  rsvpP: 'Answer here and press the button. WhatsApp opens with everything written: pick me from your contacts and send.',
  fName: 'Who’s answering?', fSat: 'Saturday 21 August: lunch and party',
  yes: 'I’ll be there', no: 'I can’t', maybe: 'Not sure yet',
  fWith: 'Name of person {i}', fCount: 'How many people are coming with you?', less: 'One person fewer', more: 'One person more',
  fStay: 'Do you need help finding a place to stay?', sYes: 'Yes', sNo: 'No',
  fDiet: 'Allergies or dietary needs', fDietPh: 'Leave blank if none',
  fSongs: 'Three songs that have to be played', fSongPh: 'Artist and title', songsHint: 'At least one is required. House jumps the queue.',
  fMsg: 'A message for me',
  preview: 'What I’ll receive', send: 'Send on WhatsApp', copy: 'Copy the reply', copied: 'Reply copied',
  errName: 'Write your name.', errSat: 'Choose whether you’re coming on Saturday.', errWith: 'This person’s name is missing.', errSongs: 'Pick at least one song.',
  after: 'Your reply only arrives once you press send in WhatsApp. Changed your mind? Reply again: the latest one counts.',
  m: { hi: 'Hi Daniel! Reply from {n}:', sat: 'Saturday 21 August', yes: 'we’ll be there! ({c})', yes1: 'I’ll be there!', no: 'can’t make it', maybe: 'not sure yet', people: 'people', with: 'With me', stay: 'I need help finding a place to stay.', diet: 'Allergies/diet', songs: 'Songs' },

  cal: 'Add to calendar', gcal: 'Google Calendar', calTitle: 'Daniel 60. Still Playing.'
},

de: {
  date1: 'Samstag', date2: '21. August 2027', what: 'Mittagessen und Party', adults: 'Nur für Erwachsene',
  press: 'Drück auf die Platte', play: 'Platte abspielen', stop: 'Platte anhalten',
  down: 'Weiter nach unten', rsvpBtn: 'Zu- oder absagen', rsvpBy: 'bis 21. Juni', deadline: 'Bitte antworte bis zum 21. Juni 2027',

  boardTitle: 'Zeitplan', left: 'Noch', days: 'Tage', hours: 'Std.', mins: 'Min.', secs: 'Sek.',
  rows: ['CHECK-IN', 'MITTAGESSEN', 'PARTY', 'HEIMREISE'],
  today: 'Heute!', over: 'Was für eine Party!',
  newsTitle: 'Gerade eingetroffen',
  news: [], // para dar uma novidade: [['Março de 2027', 'Texto da novidade.']]

  routesTitle: 'Alle Wege führen nach Leiria',
  legs: ['Du kommst von weit her? Erst mal abheben.', 'Landung in Lissabon oder Porto.', 'Der Rest geht über die Straße. Am besten im W124.', 'Angekommen. Ich warte schon auf dich.'],
  odo: 'km von Uruguay bis zur Party',
  countries: { us: 'USA', uk: 'Großbritannien', de: 'Deutschland', it: 'Italien', nl: 'Niederlande', hu: 'Ungarn', uy: 'Uruguay' },
  air: 'Mit dem Flugzeug', airP: 'Die nächsten Flughäfen sind Lissabon (150 km) und Porto (190 km).',
  bus: 'Mit dem Bus', busP: 'Von Lissabon und Porto fahren täglich Busse nach Leiria.',
  car: 'Mit dem Auto', carP: 'Die Adresse kommt spätestens 30 Tage vor der Party. Mercedes stehen im Schatten. Beim Rest sehen wir mal.',
  sleep: 'Übernachten', sleepP: 'Im August ist Hochsaison. Wenn du anreist, buch früh. Falls du Hilfe brauchst, schreib es in deine Antwort.',
  hotels: 'Zum Hotel',

  crateTitle: 'Eine kleine Auswahl aus 60 Jahren auf Platte',
  crateP: 'Die Platten, die mich begleitet haben, von 1967 bis heute. Such dir ein Jahrzehnt aus oder blätter einzeln durch.',
  e67: '1967', e70: '70er', e80: '80er', e90: '90er', e00: '2010+', listen: 'Auf Spotify hören',
  prev: 'Vorherige Platte', next: 'Nächste Platte',

  photosTitle: 'Hast du Fotos von uns?',
  photosP: 'Je älter, desto besser. Je peinlicher, noch besser. Schick sie per WhatsApp. Was man öffentlich zeigen kann, erscheint hier.',
  photosBtn: 'Fotos per WhatsApp schicken',
  photosMsg: 'Hallo Daniel! Ich habe alte Fotos von uns gefunden. Hier sind sie:',

  rsvpTitle: 'Bist du dabei?',
  rsvpP: 'Antworte hier und drück auf den Knopf. WhatsApp öffnet sich mit dem fertigen Text: such meinen Kontakt aus und schick ihn ab.',
  fName: 'Wer antwortet?', fSat: 'Samstag, 21. August: Mittagessen und Party',
  yes: 'Ich komme', no: 'Ich kann nicht', maybe: 'Weiß noch nicht',
  fWith: 'Name der {i}. Person', fCount: 'Wie viele Personen kommen mit dir?', less: 'Eine Person weniger', more: 'Eine Person mehr',
  fStay: 'Brauchst du Hilfe bei der Unterkunft?', sYes: 'Ja', sNo: 'Nein',
  fDiet: 'Allergien oder Ernährungswünsche', fDietPh: 'Wenn nichts, leer lassen',
  fSongs: 'Drei Songs, die laufen müssen', fSongPh: 'Künstler und Titel', songsHint: 'Mindestens einer muss sein. House hat Vorfahrt.',
  fMsg: 'Eine Nachricht an mich',
  preview: 'Was ich bekomme', send: 'Per WhatsApp senden', copy: 'Antwort kopieren', copied: 'Antwort kopiert',
  errName: 'Schreib deinen Namen.', errSat: 'Wähl aus, ob du am Samstag kommst.', errWith: 'Hier fehlt der Name.', errSongs: 'Such dir mindestens einen Song aus.',
  after: 'Die Antwort kommt erst an, wenn du in WhatsApp auf Senden drückst. Doch anders? Antworte einfach noch mal: Die letzte zählt.',
  m: { hi: 'Hallo Daniel! Antwort von {n}:', sat: 'Samstag, 21. August', yes: 'wir kommen! ({c})', yes1: 'ich komme!', no: 'klappt leider nicht', maybe: 'weiß noch nicht', people: 'Personen', with: 'Mit mir', stay: 'Ich brauche Hilfe bei der Unterkunft.', diet: 'Allergien/Ernährung', songs: 'Songs' },

  cal: 'In den Kalender', gcal: 'Google Kalender', calTitle: 'Daniel 60. Still Playing.'
},

it: {
  date1: 'Sabato', date2: '21 agosto 2027', what: 'Pranzo e festa', adults: 'Solo per adulti',
  press: 'Premi sul disco', play: 'Fai suonare il disco', stop: 'Ferma il disco',
  down: 'Continua sotto', rsvpBtn: 'Rispondi all’invito', rsvpBy: 'entro il 21 giugno', deadline: 'Rispondi entro il 21 giugno 2027',

  boardTitle: 'Orari', left: 'Mancano', days: 'giorni', hours: 'ore', mins: 'min', secs: 'sec',
  rows: ['CHECK-IN', 'PRANZO', 'FESTA', 'VERSO CASA'],
  today: 'È oggi!', over: 'Che festa!',
  newsTitle: 'Ultim’ora',
  news: [], // para dar uma novidade: [['Março de 2027', 'Texto da novidade.']]

  routesTitle: 'Tutte le strade portano a Leiria',
  legs: ['Vieni da lontano? Prima di tutto, decolla.', 'Atterra a Lisbona o a Porto.', 'Il resto si fa su strada. Meglio se in una W124.', 'Ci sei. Ti stavo aspettando.'],
  odo: 'km dall’Uruguay alla festa',
  countries: { us: 'USA', uk: 'Regno Unito', de: 'Germania', it: 'Italia', nl: 'Paesi Bassi', hu: 'Ungheria', uy: 'Uruguay' },
  air: 'In aereo', airP: 'Gli aeroporti più vicini sono Lisbona (150 km) e Porto (190 km).',
  bus: 'In pullman', busP: 'Ogni giorno ci sono pullman da Lisbona e da Porto per Leiria.',
  car: 'In auto', carP: 'L’indirizzo arriva al più tardi 30 giorni prima della festa. Le Mercedes stanno all’ombra. Per le altre, si vedrà.',
  sleep: 'Dove dormire', sleepP: 'Agosto è alta stagione: se vieni da fuori, prenota presto. Se ti serve aiuto, scrivimelo nella risposta.',
  hotels: 'Vedi l’hotel',

  crateTitle: 'Un piccolo assaggio di 60 anni su disco',
  crateP: 'I dischi che mi hanno accompagnato, dal 1967 a oggi. Scegli un decennio o sfogliali uno a uno.',
  e67: '1967', e70: 'Anni 70', e80: 'Anni 80', e90: 'Anni 90', e00: '2010+', listen: 'Ascolta su Spotify',
  prev: 'Disco precedente', next: 'Disco successivo',

  photosTitle: 'Hai delle foto nostre?',
  photosP: 'Più sono vecchie, meglio è. Se sono imbarazzanti, meglio ancora. Mandamele su WhatsApp: quelle presentabili finiscono qui.',
  photosBtn: 'Invia le foto su WhatsApp',
  photosMsg: 'Ciao Daniel! Ho trovato delle nostre vecchie foto. Eccole:',

  rsvpTitle: 'Vieni alla festa?',
  rsvpP: 'Rispondi qui e premi il pulsante. WhatsApp si apre con il testo già scritto: scegli il mio contatto e invia.',
  fName: 'Chi risponde?', fSat: 'Sabato 21 agosto: pranzo e festa',
  yes: 'Ci sarò', no: 'Non posso', maybe: 'Non lo so ancora',
  fWith: 'Nome della {i}ª persona', fCount: 'Quante persone vengono con te?', less: 'Una persona in meno', more: 'Una persona in più',
  fStay: 'Ti serve aiuto per l’alloggio?', sYes: 'Sì', sNo: 'No',
  fDiet: 'Allergie o esigenze alimentari', fDietPh: 'Se non ce ne sono, lascia vuoto',
  fSongs: 'Tre canzoni che non possono mancare', fSongPh: 'Artista e titolo', songsHint: 'Almeno una è obbligatoria. La house ha la precedenza.',
  fMsg: 'Un messaggio per me',
  preview: 'Quello che riceverò', send: 'Invia su WhatsApp', copy: 'Copia la risposta', copied: 'Risposta copiata',
  errName: 'Scrivi il tuo nome.', errSat: 'Scegli se vieni sabato.', errWith: 'Manca il nome di questa persona.', errSongs: 'Scegli almeno una canzone.',
  after: 'La risposta arriva solo quando premi invia su WhatsApp. Hai cambiato idea? Rispondi di nuovo: vale l’ultima.',
  m: { hi: 'Ciao Daniel! Risposta di {n}:', sat: 'Sabato 21 agosto', yes: 'ci saremo! ({c})', yes1: 'ci sarò!', no: 'non posso', maybe: 'non lo so ancora', people: 'persone', with: 'Con me', stay: 'Mi serve aiuto per l’alloggio.', diet: 'Allergie/dieta', songs: 'Canzoni' },

  cal: 'Aggiungi al calendario', gcal: 'Google Calendar', calTitle: 'Daniel 60. Still Playing.'
}
};

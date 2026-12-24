/* ------------------------------------------------------------------
   TODOS OS TEXTOS DO SITE. Para mudar uma frase, muda-a aqui, nas
   quatro línguas: pt, en, de, it.
   ------------------------------------------------------------------ */

window.FESTA = {
  dia: '2027-08-21',
  // Muda '--:--' para a hora certa (por exemplo '13:00') quando souberes.
  horas: ['--:--', '--:--', '--:--', '--:--'],
  hoteis: 'https://www.google.com/maps/search/hotels+in+Leiria+Portugal',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Leiria+Portugal'
};

window.TEXTOS = {

pt: {
  hello: 'Olá, {n}!',
  date1: 'Sábado', date2: '21 de agosto de 2027', what: 'Almoço e festa', adults: 'Só para adultos',
  press: 'Carrega no disco', play: 'Pôr o disco a tocar', stop: 'Parar o disco',
  rsvpBtn: 'Confirmar presença',

  boardTitle: 'Partidas', left: 'Faltam', days: 'dias', hours: 'horas', mins: 'min', secs: 'seg',
  rows: ['ABRAÇOS', 'ALMOÇO', 'PISTA DE DANÇA', 'IR PARA CASA'],
  status: ['Hora a confirmar', 'Hora a confirmar', 'Hora a confirmar', 'Sem previsão'],
  lps: 'Até lá ainda cabem {n} LPs, lado A e lado B.',
  today: 'É hoje!', over: 'Que festa!',
  newsTitle: 'Última hora',
  news: [['Dezembro de 2026', 'O site está no ar. A hora e a morada chegam assim que estiverem fechadas.']],

  routesTitle: 'Todos os caminhos vão dar a Leiria',
  legs: ['Vens de longe? Primeiro, levanta voo.', 'Aterra em Lisboa ou no Porto.', 'O resto faz-se por estrada. De preferência, num W124.', 'Chegaste. Estou à tua espera.'],
  odo: 'km de Nova Iorque à festa',
  countries: { us: 'EUA', uk: 'Reino Unido', de: 'Alemanha', it: 'Itália' },
  air: 'De avião', airP: 'Lisboa fica a cerca de 150 km de Leiria e o Porto a cerca de 190 km.',
  bus: 'De autocarro', busP: 'Há autocarros todos os dias de Lisboa e do Porto para Leiria.',
  car: 'De carro', carP: 'A morada e o estacionamento seguem mais perto da data. Os Mercedes ficam à sombra. Os outros, logo se vê.',
  sleep: 'Onde dormir', sleepP: 'Agosto é época alta. Se vens de fora, marca cedo. Se precisares de ajuda, diz-me na resposta.',
  hotels: 'Ver hotéis em Leiria', map: 'Ver Leiria no mapa',

  crateTitle: '60 anos em discos',
  crateP: 'Passa os discos. Uns são do ano em que nasci, outros vieram melhorar o mundo depois.',
  prev: 'Disco anterior', next: 'Disco seguinte',
  discs: [
    ['1967', 'O 737 levanta voo', 'A 9 de abril, o primeiro Boeing 737 sai de Seattle e fica duas horas e meia no ar. Ainda hoje o podes apanhar para vir à festa.'],
    ['1967', 'Nasce a AMG', 'Dois engenheiros saem da Mercedes e montam oficina num velho moinho. Também faz 60 anos em 2027. Também não abranda.'],
    ['1967', 'A televisão ganha cor', 'Em Berlim, Willy Brandt carrega no botão vermelho que liga a cor. A cor aparece uns segundos antes. O botão era a fingir.'],
    ['1984', 'Chega o W124', 'A Mercedes faz mais de dois milhões e meio até 1997. Um deles andou quase um milhão de milhas com o motor de origem. Sessenta anos, para um W124, é rodagem.'],
    ['1984', 'House, do princípio', 'Em Chicago, Jesse Saunders lança «On and On», que muitos consideram o primeiro disco de house. O bombo nunca mais parou.'],
    ['1988', 'Detroit responde: techno', 'Sai a coletânea «Techno! The New Dance Sound of Detroit» e a Europa descobre que afinal não precisava de dormir.'],
    ['1998', 'Nasce a IVAO', 'A 16 de dezembro, pilotos e controladores virtuais ganham uma rede só deles. Desde então, há quem aterre em Lisboa sem sair do sofá.'],
    ['2017', 'Portugal ganha a Eurovisão', 'Só foram precisos 53 anos de tentativas. Em 1967 tínhamos ficado em 12.º lugar.'],
    ['2027', '60. Still playing.', 'Disco novo, prensagem única. Sai a 21 de agosto, em Leiria.']
  ],

  photosTitle: 'Tens fotografias minhas?',
  photosP: 'Quanto mais antigas, melhor. Quanto piores, melhor ainda. Manda-mas pelo WhatsApp, e as que puderem ser vistas em público aparecem aqui.',
  photosBtn: 'Enviar fotos pelo WhatsApp',
  photosMsg: 'Olá Daniel! Encontrei umas fotografias antigas tuas. Aqui vão:',
  photos: ['A do bigode', 'A que eu nego', 'A das calças à boca de sino', 'A que ninguém sabe datar', 'A que só tu tens'],

  rsvpTitle: 'Vens à festa?',
  rsvpP: 'Responde aqui e carrega no botão. O WhatsApp abre com tudo escrito: escolhe o meu contacto e envia.',
  fName: 'Quem responde?', fSat: 'Sábado, 21 de agosto: almoço e festa',
  yes: 'Vou', no: 'Não posso', maybe: 'Ainda não sei',
  fCount: 'Quantas pessoas, contigo?', less: 'Menos uma pessoa', more: 'Mais uma pessoa',
  fStay: 'Precisas de ajuda com o alojamento?', sYes: 'Sim', sNo: 'Não',
  fDiet: 'Alergias ou restrições alimentares', fDietPh: 'Se não houver, deixa em branco',
  fSongs: 'Três músicas que não podem faltar', fSongPh: 'Artista e título', songsHint: 'House e techno têm Via Verde.',
  fMsg: 'Uma mensagem para mim',
  preview: 'O que vou receber', send: 'Enviar pelo WhatsApp', copy: 'Copiar a resposta', copied: 'Resposta copiada',
  errName: 'Escreve o teu nome.', errSat: 'Escolhe se vens no sábado.', errX: 'Falta uma resposta aqui.',
  after: 'A resposta só chega depois de carregares em enviar no WhatsApp. Se mudares de ideias, responde outra vez: conta a última.',
  m: { hi: 'Olá Daniel! Resposta de {n}:', sat: 'Sábado, 21 de agosto', yes: 'vamos! ({c})', yes1: 'vou!', no: 'não dá', maybe: 'ainda não sei', people: 'pessoas', stay: 'Preciso de ajuda com o alojamento.', diet: 'Alergias/restrições', songs: 'Músicas', code: 'Para a lista do Daniel (não apagar):' },

  cal: 'Juntar ao calendário', gcal: 'Google Calendar', calTitle: 'Daniel 60. Still Playing.'
},

en: {
  hello: 'Hello, {n}!',
  date1: 'Saturday', date2: '21 August 2027', what: 'Lunch and party', adults: 'Adults only',
  press: 'Press the record', play: 'Play the record', stop: 'Stop the record',
  rsvpBtn: 'Send your RSVP',

  boardTitle: 'Departures', left: 'Time to party', days: 'days', hours: 'hours', mins: 'min', secs: 'sec',
  rows: ['HUGS', 'LUNCH', 'DANCE FLOOR', 'GOING HOME'],
  status: ['Time to follow', 'Time to follow', 'Time to follow', 'Delayed'],
  lps: 'You can still fit in {n} LPs before then, both sides.',
  today: 'It’s today!', over: 'What a party!',
  newsTitle: 'Just in',
  news: [['December 2026', 'The website is live. Times and address will follow as soon as they are settled.']],

  routesTitle: 'All roads lead to Leiria',
  legs: ['Coming from afar? First, take off.', 'Land in Lisbon or Porto.', 'The rest is by road. Preferably in a W124.', 'You made it. I’ve been expecting you.'],
  odo: 'km from New York to the party',
  countries: { us: 'USA', uk: 'UK', de: 'Germany', it: 'Italy' },
  air: 'By plane', airP: 'Lisbon is about 150 km from Leiria, and Porto about 190 km.',
  bus: 'By coach', busP: 'Coaches run every day from both Lisbon and Porto to Leiria.',
  car: 'By car', carP: 'Address and parking will follow closer to the date. Mercedes get the shade. Everyone else, we’ll see.',
  sleep: 'Where to stay', sleepP: 'August is high season, so book early if you’re travelling. If you need help, tell me in your RSVP.',
  hotels: 'See hotels in Leiria', map: 'See Leiria on the map',

  crateTitle: '60 years on record',
  crateP: 'Flip through the crate. Some are from the year I was born, others came along later and improved things.',
  prev: 'Previous record', next: 'Next record',
  discs: [
    ['1967', 'The 737 takes off', 'On 9 April the first Boeing 737 leaves Seattle and stays up for two and a half hours. You can still catch one to the party.'],
    ['1967', 'AMG is born', 'Two engineers leave Mercedes and set up shop in an old mill. AMG turns 60 in 2027 too. It isn’t slowing down either.'],
    ['1967', 'Television gets colour', 'In Berlin, Willy Brandt presses the red button that switches on colour. The colour arrives a few seconds early. The button was a fake.'],
    ['1984', 'The W124 arrives', 'Mercedes builds more than two and a half million by 1997. One of them did nearly a million miles on its original engine. For a W124, sixty is barely run in.'],
    ['1984', 'House, from the start', 'In Chicago, Jesse Saunders releases “On and On”, which many call the first house record. The kick drum hasn’t stopped since.'],
    ['1988', 'Detroit answers: techno', 'The compilation “Techno! The New Dance Sound of Detroit” comes out, and Europe realises it never needed sleep.'],
    ['1998', 'IVAO is founded', 'On 16 December, virtual pilots and controllers get a network of their own. People have been landing in Lisbon from the sofa ever since.'],
    ['2017', 'Portugal wins Eurovision', 'It only took 53 years of trying. In 1967 we came 12th.'],
    ['2027', '60. Still playing.', 'New record, one pressing only. Out on 21 August, in Leiria.']
  ],

  photosTitle: 'Got any photos of me?',
  photosP: 'The older the better. The worse, better still. Send them on WhatsApp, and the ones fit for public viewing will appear here.',
  photosBtn: 'Send photos on WhatsApp',
  photosMsg: 'Hi Daniel! I found some old photos of you. Here they are:',
  photos: ['The moustache one', 'The one I deny', 'The one with the flares', 'The one nobody can date', 'The one only you have'],

  rsvpTitle: 'Are you coming?',
  rsvpP: 'Answer here and press the button. WhatsApp opens with everything written: pick me from your contacts and send.',
  fName: 'Who’s answering?', fSat: 'Saturday 21 August: lunch and party',
  yes: 'I’ll be there', no: 'I can’t', maybe: 'Not sure yet',
  fCount: 'How many of you, including yourself?', less: 'One person fewer', more: 'One person more',
  fStay: 'Do you need help finding a place to stay?', sYes: 'Yes', sNo: 'No',
  fDiet: 'Allergies or dietary needs', fDietPh: 'Leave blank if none',
  fSongs: 'Three songs that have to be played', fSongPh: 'Artist and title', songsHint: 'House and techno jump the queue.',
  fMsg: 'A message for me',
  preview: 'What I’ll receive', send: 'Send on WhatsApp', copy: 'Copy the reply', copied: 'Reply copied',
  errName: 'Write your name.', errSat: 'Choose whether you’re coming on Saturday.', errX: 'An answer is missing here.',
  after: 'Your reply only arrives once you press send in WhatsApp. Changed your mind? Reply again: the latest one counts.',
  m: { hi: 'Hi Daniel! Reply from {n}:', sat: 'Saturday 21 August', yes: 'we’ll be there! ({c})', yes1: 'I’ll be there!', no: 'can’t make it', maybe: 'not sure yet', people: 'people', stay: 'I need help finding a place to stay.', diet: 'Allergies/diet', songs: 'Songs', code: 'For Daniel’s list (please keep):' },

  cal: 'Add to calendar', gcal: 'Google Calendar', calTitle: 'Daniel 60. Still Playing.'
},

de: {
  hello: 'Hallo, {n}!',
  date1: 'Samstag', date2: '21. August 2027', what: 'Mittagessen und Party', adults: 'Nur für Erwachsene',
  press: 'Drück auf die Platte', play: 'Platte abspielen', stop: 'Platte anhalten',
  rsvpBtn: 'Zu- oder absagen',

  boardTitle: 'Abflug', left: 'Noch', days: 'Tage', hours: 'Std.', mins: 'Min.', secs: 'Sek.',
  rows: ['UMARMUNGEN', 'MITTAGESSEN', 'TANZFLÄCHE', 'HEIMREISE'],
  status: ['Uhrzeit folgt', 'Uhrzeit folgt', 'Uhrzeit folgt', 'Verspätet'],
  lps: 'Bis dahin passen noch {n} LPs, Seite A und Seite B.',
  today: 'Heute!', over: 'Was für eine Party!',
  newsTitle: 'Gerade eingetroffen',
  news: [['Dezember 2026', 'Die Website ist online. Uhrzeit und Adresse folgen, sobald sie feststehen.']],

  routesTitle: 'Alle Wege führen nach Leiria',
  legs: ['Du kommst von weit her? Erst mal abheben.', 'Landung in Lissabon oder Porto.', 'Der Rest geht über die Straße. Am besten im W124.', 'Angekommen. Ich warte schon auf dich.'],
  odo: 'km von New York bis zur Party',
  countries: { us: 'USA', uk: 'Großbritannien', de: 'Deutschland', it: 'Italien' },
  air: 'Mit dem Flugzeug', airP: 'Von Lissabon sind es etwa 150 km bis Leiria, von Porto etwa 190 km.',
  bus: 'Mit dem Bus', busP: 'Von Lissabon und Porto fahren täglich Busse nach Leiria.',
  car: 'Mit dem Auto', carP: 'Adresse und Parkplätze folgen kurz vor dem Termin. Mercedes stehen im Schatten. Beim Rest sehen wir mal.',
  sleep: 'Übernachten', sleepP: 'Im August ist Hochsaison. Wenn du anreist, buch früh. Falls du Hilfe brauchst, schreib es in deine Antwort.',
  hotels: 'Hotels in Leiria ansehen', map: 'Leiria auf der Karte',

  crateTitle: '60 Jahre auf Platte',
  crateP: 'Blätter durch die Kiste. Manche sind aus meinem Geburtsjahr, andere haben die Welt erst später verbessert.',
  prev: 'Vorherige Platte', next: 'Nächste Platte',
  discs: [
    ['1967', 'Die 737 hebt ab', 'Am 9. April startet die erste Boeing 737 in Seattle und bleibt zweieinhalb Stunden oben. Zur Party kannst du immer noch eine nehmen.'],
    ['1967', 'AMG entsteht', 'Zwei Ingenieure verlassen Mercedes und richten sich in einer alten Mühle ein. AMG wird 2027 auch 60. Und wird auch nicht langsamer.'],
    ['1967', 'Das Fernsehen wird bunt', 'In Berlin drückt Willy Brandt den roten Knopf für das Farbfernsehen. Die Farbe ist ein paar Sekunden früher da. Der Knopf war eine Attrappe.'],
    ['1984', 'Der W124 kommt', 'Bis 1997 baut Mercedes über zweieinhalb Millionen. Einer lief fast eine Million Meilen mit dem ersten Motor. Mit sechzig ist ein W124 gerade eingefahren.'],
    ['1984', 'House, ganz am Anfang', 'In Chicago bringt Jesse Saunders „On and On“ heraus, für viele die erste House-Platte. Die Bassdrum hat seitdem nicht aufgehört.'],
    ['1988', 'Detroit antwortet: Techno', 'Der Sampler „Techno! The New Dance Sound of Detroit“ erscheint, und Europa merkt, dass es gar keinen Schlaf braucht.'],
    ['1998', 'Die IVAO wird gegründet', 'Am 16. Dezember bekommen virtuelle Piloten und Lotsen ihr eigenes Netz. Seitdem landen manche in Lissabon, ohne vom Sofa aufzustehen.'],
    ['2017', 'Portugal gewinnt den ESC', 'Es hat nur 53 Jahre gedauert. 1967 waren wir noch Zwölfte.'],
    ['2027', '60. Still playing.', 'Neue Platte, einmalige Pressung. Erscheint am 21. August in Leiria.']
  ],

  photosTitle: 'Hast du Fotos von mir?',
  photosP: 'Je älter, desto besser. Je peinlicher, noch besser. Schick sie per WhatsApp. Was man öffentlich zeigen kann, erscheint hier.',
  photosBtn: 'Fotos per WhatsApp schicken',
  photosMsg: 'Hallo Daniel! Ich habe alte Fotos von dir gefunden. Hier sind sie:',
  photos: ['Das mit dem Schnurrbart', 'Das ich abstreite', 'Das mit der Schlaghose', 'Das keiner datieren kann', 'Das nur du hast'],

  rsvpTitle: 'Bist du dabei?',
  rsvpP: 'Antworte hier und drück auf den Knopf. WhatsApp öffnet sich mit dem fertigen Text: such meinen Kontakt aus und schick ihn ab.',
  fName: 'Wer antwortet?', fSat: 'Samstag, 21. August: Mittagessen und Party',
  yes: 'Ich komme', no: 'Ich kann nicht', maybe: 'Weiß noch nicht',
  fCount: 'Wie viele seid ihr, dich mitgezählt?', less: 'Eine Person weniger', more: 'Eine Person mehr',
  fStay: 'Brauchst du Hilfe bei der Unterkunft?', sYes: 'Ja', sNo: 'Nein',
  fDiet: 'Allergien oder Ernährungswünsche', fDietPh: 'Wenn nichts, leer lassen',
  fSongs: 'Drei Songs, die laufen müssen', fSongPh: 'Künstler und Titel', songsHint: 'House und Techno haben Vorfahrt.',
  fMsg: 'Eine Nachricht an mich',
  preview: 'Was ich bekomme', send: 'Per WhatsApp senden', copy: 'Antwort kopieren', copied: 'Antwort kopiert',
  errName: 'Schreib deinen Namen.', errSat: 'Wähl aus, ob du am Samstag kommst.', errX: 'Hier fehlt noch eine Antwort.',
  after: 'Die Antwort kommt erst an, wenn du in WhatsApp auf Senden drückst. Doch anders? Antworte einfach noch mal: Die letzte zählt.',
  m: { hi: 'Hallo Daniel! Antwort von {n}:', sat: 'Samstag, 21. August', yes: 'wir kommen! ({c})', yes1: 'ich komme!', no: 'klappt leider nicht', maybe: 'weiß noch nicht', people: 'Personen', stay: 'Ich brauche Hilfe bei der Unterkunft.', diet: 'Allergien/Ernährung', songs: 'Songs', code: 'Für Daniels Liste (bitte stehen lassen):' },

  cal: 'In den Kalender', gcal: 'Google Kalender', calTitle: 'Daniel 60. Still Playing.'
},

it: {
  hello: 'Ciao, {n}!',
  date1: 'Sabato', date2: '21 agosto 2027', what: 'Pranzo e festa', adults: 'Solo per adulti',
  press: 'Premi sul disco', play: 'Fai suonare il disco', stop: 'Ferma il disco',
  rsvpBtn: 'Rispondi all’invito',

  boardTitle: 'Partenze', left: 'Mancano', days: 'giorni', hours: 'ore', mins: 'min', secs: 'sec',
  rows: ['ABBRACCI', 'PRANZO', 'PISTA DA BALLO', 'TORNARE A CASA'],
  status: ['Orario in arrivo', 'Orario in arrivo', 'Orario in arrivo', 'In ritardo'],
  lps: 'Prima di allora ci stanno ancora {n} LP, lato A e lato B.',
  today: 'È oggi!', over: 'Che festa!',
  newsTitle: 'Ultim’ora',
  news: [['Dicembre 2026', 'Il sito è online. Orario e indirizzo arrivano appena sono definitivi.']],

  routesTitle: 'Tutte le strade portano a Leiria',
  legs: ['Vieni da lontano? Prima di tutto, decolla.', 'Atterra a Lisbona o a Porto.', 'Il resto si fa su strada. Meglio se in una W124.', 'Ci sei. Ti stavo aspettando.'],
  odo: 'km da New York alla festa',
  countries: { us: 'USA', uk: 'Regno Unito', de: 'Germania', it: 'Italia' },
  air: 'In aereo', airP: 'Lisbona è a circa 150 km da Leiria, Porto a circa 190 km.',
  bus: 'In pullman', busP: 'Ogni giorno ci sono pullman da Lisbona e da Porto per Leiria.',
  car: 'In auto', carP: 'Indirizzo e parcheggio arrivano più avanti. Le Mercedes stanno all’ombra. Per le altre, si vedrà.',
  sleep: 'Dove dormire', sleepP: 'Agosto è alta stagione: se vieni da fuori, prenota presto. Se ti serve aiuto, scrivimelo nella risposta.',
  hotels: 'Vedi gli hotel a Leiria', map: 'Vedi Leiria sulla mappa',

  crateTitle: '60 anni su disco',
  crateP: 'Sfoglia i dischi. Alcuni sono dell’anno in cui sono nato, altri sono arrivati dopo a migliorare le cose.',
  prev: 'Disco precedente', next: 'Disco successivo',
  discs: [
    ['1967', 'Il 737 prende il volo', 'Il 9 aprile il primo Boeing 737 parte da Seattle e resta in aria due ore e mezza. Per venire alla festa puoi ancora prenderne uno.'],
    ['1967', 'Nasce la AMG', 'Due ingegneri lasciano la Mercedes e aprono un’officina in un vecchio mulino. Anche la AMG compie 60 anni nel 2027. E neanche lei rallenta.'],
    ['1967', 'La TV tedesca passa al colore', 'A Berlino Willy Brandt preme il pulsante rosso che accende il colore. Il colore arriva qualche secondo prima. Il pulsante era finto.'],
    ['1984', 'Arriva la W124', 'Fino al 1997 Mercedes ne costruisce più di due milioni e mezzo. Una ha fatto quasi un milione di miglia con il motore originale. A sessant’anni, una W124 ha appena finito il rodaggio.'],
    ['1984', 'House, dall’inizio', 'A Chicago Jesse Saunders pubblica «On and On», per molti il primo disco house. Da allora la cassa non si è più fermata.'],
    ['1988', 'Detroit risponde: techno', 'Esce la raccolta «Techno! The New Dance Sound of Detroit» e l’Europa scopre che dormire non serviva.'],
    ['1998', 'Nasce la IVAO', 'Il 16 dicembre piloti e controllori virtuali hanno una rete tutta loro. Da allora c’è chi atterra a Lisbona senza alzarsi dal divano.'],
    ['2017', 'Il Portogallo vince l’Eurovision', 'Sono bastati 53 anni di tentativi. Nel 1967 eravamo arrivati dodicesimi.'],
    ['2027', '60. Still playing.', 'Disco nuovo, stampa unica. Esce il 21 agosto, a Leiria.']
  ],

  photosTitle: 'Hai delle mie foto?',
  photosP: 'Più sono vecchie, meglio è. Se sono imbarazzanti, meglio ancora. Mandamele su WhatsApp: quelle presentabili finiscono qui.',
  photosBtn: 'Invia le foto su WhatsApp',
  photosMsg: 'Ciao Daniel! Ho trovato delle tue vecchie foto. Eccole:',
  photos: ['Quella con i baffi', 'Quella che nego', 'Quella coi pantaloni a zampa', 'Quella senza data', 'Quella che hai solo tu'],

  rsvpTitle: 'Vieni alla festa?',
  rsvpP: 'Rispondi qui e premi il pulsante. WhatsApp si apre con il testo già scritto: scegli il mio contatto e invia.',
  fName: 'Chi risponde?', fSat: 'Sabato 21 agosto: pranzo e festa',
  yes: 'Ci sarò', no: 'Non posso', maybe: 'Non lo so ancora',
  fCount: 'Quanti siete in tutto?', less: 'Una persona in meno', more: 'Una persona in più',
  fStay: 'Ti serve aiuto per l’alloggio?', sYes: 'Sì', sNo: 'No',
  fDiet: 'Allergie o esigenze alimentari', fDietPh: 'Se non ce ne sono, lascia vuoto',
  fSongs: 'Tre canzoni che non possono mancare', fSongPh: 'Artista e titolo', songsHint: 'House e techno hanno la precedenza.',
  fMsg: 'Un messaggio per me',
  preview: 'Quello che riceverò', send: 'Invia su WhatsApp', copy: 'Copia la risposta', copied: 'Risposta copiata',
  errName: 'Scrivi il tuo nome.', errSat: 'Scegli se vieni sabato.', errX: 'Qui manca una risposta.',
  after: 'La risposta arriva solo quando premi invia su WhatsApp. Hai cambiato idea? Rispondi di nuovo: vale l’ultima.',
  m: { hi: 'Ciao Daniel! Risposta di {n}:', sat: 'Sabato 21 agosto', yes: 'ci saremo! ({c})', yes1: 'ci sarò!', no: 'non posso', maybe: 'non lo so ancora', people: 'persone', stay: 'Mi serve aiuto per l’alloggio.', diet: 'Allergie/dieta', songs: 'Canzoni', code: 'Per la lista di Daniel (non cancellare):' },

  cal: 'Aggiungi al calendario', gcal: 'Google Calendar', calTitle: 'Daniel 60. Still Playing.'
}
};

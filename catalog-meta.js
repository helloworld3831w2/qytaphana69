/* Editorial metadata for the catalog.
   Keys are the 3-digit number at the start of a school-collection file name (see catalog-data.js).
   Everything here is curated by hand and can be edited by the librarian. */
window.CATALOG_META = {
  /* Scans whose first page is plain text: the site draws a typographic cover instead. */
  plainCovers: ['003','005','006','010','015','023','024','027','029','039','040','041','042','043','045','046','047','048','050','051','052','058','059','063','064','066','067','069','070','074'],
  /* Use a better scan from a grouped duplicate file. */
  coverOverride: { '034': 'assets/covers-hd/035-Книга-_Икигаи-_.jpg' },
  /* High-resolution covers rendered from the PDFs (760 px wide). */
  hdCovers: 'assets/covers-hd/',

  /* Recommended school grades (ориентировочно, по программе литературы). */
  grades: {
    '5-7':  ['043','036','042','018','075','006','064','015'],
    '8-9':  ['048','066','045','020','070','021','017','010','032'],
    '10-11':['011','012','013','014','067','074','016','025','044','009','041']
  },

  /* Home page selections */
  hero: ['044','011','017','034','020'],
  trending: ['043','017','034','006','011','067','009','019','036','044'],
  newArrivals: ['075','074','073','072','069','068'],
  librarianPick: { main: '017', more: ['036','043','025'] },

  /* Short annotations (RU · KK · EN). */
  about: {
    '038': {ru:'Воспоминания Ли Куан Ю, первого премьер-министра Сингапура, о том, как небольшая бедная страна за одно поколение стала одной из самых развитых.',kk:'Сингапурдың тұңғыш премьер-министрі Ли Куан Юдің шағын кедей елдің бір ұрпақ ішінде дамыған мемлекетке айналуы туралы естеліктері.',en:'Memoirs of Lee Kuan Yew, Singapore’s first prime minister, on how a small poor country became one of the most developed in a single generation.'},
    '002': {ru:'Практическое руководство о том, как готовиться к переговорам, договариваться и находить решения, выгодные обеим сторонам.',kk:'Келіссөзге дайындалу, келісу және екі жаққа да тиімді шешім табу туралы практикалық нұсқаулық.',en:'A practical guide to preparing for negotiations and finding solutions that work for both sides.'},
    '029': {ru:'Знаменитая поэма Жубана Молдагалиева об истории и судьбе казахского народа.',kk:'Жұбан Молдағалиевтің қазақ халқының тарихы мен тағдыры туралы атақты поэмасы.',en:'Zhuban Moldagaliyev’s famous poem about the history and fate of the Kazakh people.'},
    '041': {ru:'Первый том собрания сочинений поэта Магжана Жумабаева.',kk:'Ақын Мағжан Жұмабаев шығармалар жинағының бірінші томы.',en:'Volume one of the collected works of the poet Magzhan Zhumabayev.'},
    '082': {ru:'Русская народная сказка. Полный текст крупным шрифтом.',kk:'Орыс халық ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A Russian folk tale, in Russian. Full text in large print.'},
    '083': {ru:'Русская народная сказка. Полный текст крупным шрифтом.',kk:'Орыс халық ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A Russian folk tale, in Russian. Full text in large print.'},
    '084': {ru:'Русская народная сказка. Полный текст крупным шрифтом.',kk:'Орыс халық ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A Russian folk tale, in Russian. Full text in large print.'},
    '085': {ru:'Русская народная сказка. Полный текст крупным шрифтом.',kk:'Орыс халық ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A Russian folk tale, in Russian. Full text in large print.'},
    '086': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'К. Д. Ушинский ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by K. D. Ushinsky, in Russian. Full text in large print.'},
    '087': {ru:'Русская народная сказка. Полный текст крупным шрифтом.',kk:'Орыс халық ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A Russian folk tale, in Russian. Full text in large print.'},
    '088': {ru:'Русская народная сказка. Полный текст крупным шрифтом.',kk:'Орыс халық ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A Russian folk tale, in Russian. Full text in large print.'},
    '089': {ru:'Русская народная сказка. Полный текст крупным шрифтом.',kk:'Орыс халық ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A Russian folk tale, in Russian. Full text in large print.'},
    '090': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Л. Н. Толстой ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by Leo Tolstoy, in Russian. Full text in large print.'},
    '091': {ru:'Русская народная сказка крупным шрифтом, с маленьким сокращением.',kk:'Орыс халық ертегісі (орыс тілінде), ірі әріппен, аздап қысқартылған.',en:'A Russian folk tale in large print, slightly shortened, in Russian.'},
    '092': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'С. Т. Аксаков ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by Sergey Aksakov, in Russian. Full text in large print.'},
    '093': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'А. С. Пушкин ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by Alexander Pushkin, in Russian. Full text in large print.'},
    '094': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'А. С. Пушкин ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by Alexander Pushkin, in Russian. Full text in large print.'},
    '095': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'П. П. Ершов ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by Pyotr Yershov, in Russian. Full text in large print.'},
    '096': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Х. К. Андерсен ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by H. C. Andersen, in Russian. Full text in large print.'},
    '097': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Х. К. Андерсен ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by H. C. Andersen, in Russian. Full text in large print.'},
    '098': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Х. К. Андерсен ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by H. C. Andersen, in Russian. Full text in large print.'},
    '099': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Х. К. Андерсен ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by H. C. Andersen, in Russian. Full text in large print.'},
    '100': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Х. К. Андерсен ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by H. C. Andersen, in Russian. Full text in large print.'},
    '101': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Ағайынды Гриммдер ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by the Brothers Grimm, in Russian. Full text in large print.'},
    '102': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'Ағайынды Гриммдер ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by the Brothers Grimm, in Russian. Full text in large print.'},
    '103': {ru:'Сказка. Полный текст на русском языке крупным шрифтом.',kk:'В. Гауф ертегісі (орыс тілінде). Толық мәтіні ірі әріппен берілген.',en:'A tale by Wilhelm Hauff, in Russian. Full text in large print.'},
    '104': {ru:'23 коротких поучительных рассказа Ыбырая Алтынсарина на казахском языке.',kk:'Ыбырай Алтынсариннің балаларға арналған 23 қысқа әңгімесі.',en:'23 short stories for children by Ybyrai Altynsarin, in Kazakh.'},
    '105': {ru:'Рассказ о двух мальчиках, которые отстали от кочевья и сами нашли дорогу домой. На казахском языке.',kk:'Көштен қалып қойған Асан мен Үсеннің үйіне жол тапқаны туралы әңгіме.',en:'A story about two boys who fell behind their camp and found the way home, in Kazakh.'},
    '106': {ru:'Рассказ о мальчике в плену и ласточке, которая принесла весть его родителям. На казахском языке.',kk:'Тұтқындағы бала мен оның хабарын жеткізген қарлығаш туралы әңгіме.',en:'A story about a captive boy and the swallow that carried his message home, in Kazakh.'},
    '107': {ru:'Казахская народная сказка о батыре Ер Тостике. Полный текст на казахском языке.',kk:'Ер Төстік батыр туралы қазақ халық ертегісі. Толық мәтіні.',en:'A Kazakh folk tale about the hero Er Tostik. Full text in Kazakh.'},
    '108': {ru:'Казахская народная сказка о Хасане и птице Самрук. Полный текст на казахском языке.',kk:'Хасан мен самұрық құс туралы қазақ халық ертегісі. Толық мәтіні.',en:'A Kazakh folk tale about Hasan and the Samruk bird. Full text in Kazakh.'},
    '077': {ru:'Список из 20 книг и сказок для 1 класса на казахском языке, с темой каждой книги и QR-кодами.',kk:'1-сынып оқушыларына арналған 20 кітап пен ертегінің тізімі: әр кітаптың тақырыбы және QR-кодтары бар.',en:'A list of 20 books and tales for Grade 1 in Kazakh, with themes and QR codes.'},
    '078': {ru:'20 народных сказок в кратком пересказе: у каждой есть вывод «Чему учит» и ссылка на полный текст.',kk:'20 халық ертегісі қысқаша мазмұнмен: әрқайсысында «Неге үйретеді» қорытындысы мен толық мәтінге сілтеме бар (орыс тілінде).',en:'20 folk tales briefly retold in Russian, each with its lesson and a link to the full text.'},
    '079': {ru:'Список из 50 сказок, книг и комиксов для 2 класса на казахском языке: краткое описание и QR-код для поиска.',kk:'2-сынып оқушыларына арналған 50 ертегі, кітап пен комикстің тізімі: қысқаша сипаттамасы және іздеуге арналған QR-коды бар.',en:'A list of 50 tales, books and comics for Grade 2 in Kazakh, with short descriptions and QR codes for searching.'},
    '080': {ru:'Список из 50 сказок, книг и комиксов для 3 класса на русском языке: краткое описание и QR-код для поиска.',kk:'3-сынып оқушыларына арналған 50 ертегі, кітап пен комикстің орыс тіліндегі тізімі: қысқаша сипаттамасы және QR-коды бар.',en:'A list of 50 tales, books and comics for Grade 3 in Russian, with short descriptions and QR codes for searching.'},
    '081': {ru:'Список из 50 сказок, книг и комиксов для 3 класса на английском языке: краткое описание и QR-код для поиска.',kk:'3-сынып оқушыларына арналған 50 ертегі, кітап пен комикстің ағылшын тіліндегі тізімі: қысқаша сипаттамасы және QR-коды бар.',en:'A list of 50 tales, books and comics for Grade 3 in English, with short descriptions and QR codes for searching.'},
    '076': {ru:'Издание «Педагогики» Магжана Жумабаева на русском языке (Петропавловск, 2019).',kk:'Мағжан Жұмабаев «Педагогикасының» орыс тіліндегі басылымы (Петропавл, 2019).',en:'The Russian-language edition of Magzhan Zhumabayev’s “Pedagogy” (Petropavl, 2019).'},
    '054': {ru:'«Педагогика» Магжана Жумабаева (1922) — один из первых учебников педагогики на казахском языке.',kk:'Мағжан Жұмабаевтың «Педагогикасы» (1922) — қазақ тіліндегі алғашқы педагогика оқулықтарының бірі.',en:'Magzhan Zhumabayev’s “Pedagogy” (1922), one of the first pedagogy textbooks in Kazakh.'},
    '056': {ru:'Книга для учителей о рефлексивном обучении: как анализировать уроки и улучшать преподавание.',kk:'Мұғалімдерге арналған рефлексивті оқыту туралы кітап: сабақты талдау және оқытуды жетілдіру.',en:'A book for teachers on reflective teaching: analysing lessons and improving practice.'},
    '061': {ru:'Книга о Томирис — царице массагетов, победившей персидского царя Кира.',kk:'Парсы патшасы Кирді жеңген массагеттер патшайымы Томирис туралы кітап.',en:'A book about Tomyris, queen of the Massagetae, who defeated the Persian king Cyrus.'},
    '064': {ru:'Произведения Ыбырая Алтынсарина — классика казахской детской литературы.',kk:'Ыбырай Алтынсарин шығармалары — қазақ балалар әдебиетінің классикасы.',en:'Works by Ybyrai Altynsarin, a classic of Kazakh children’s literature.'},
    '068': {ru:'Исторический роман о Кабанбай-батыре, прозванном «Дарабоз».',kk:'«Дарабоз» атанған Қабанбай батыр туралы тарихи роман.',en:'A historical novel about Kabanbai Batyr, known as “Daraboz”.'},
    '024': {ru:'Книга Григория Петрова о Финляндии: как образование и труд помогли небольшой стране построить сильное общество.',kk:'Григорий Петровтың Финляндия туралы кітабы: білім мен еңбек шағын елге мықты қоғам құруға қалай көмектесті.',en:'Grigory Petrov’s book about Finland: how education and work helped a small country build a strong society.'},
    '063': {ru:'Книга Григория Петрова о Финляндии: как образование и труд помогли небольшой стране построить сильное общество.',kk:'Григорий Петровтың Финляндия туралы кітабы: білім мен еңбек шағын елге мықты қоғам құруға қалай көмектесті.',en:'Grigory Petrov’s book about Finland: how education and work helped a small country build a strong society.'},
    '011': {ru:'Роман-эпопея о юности и становлении поэта Абая Кунанбаева на фоне жизни казахской степи XIX века.',kk:'Абай Құнанбайұлының жастық шағы мен ақын ретінде қалыптасуы туралы, XIX ғасырдағы қазақ даласының өмірін бейнелейтін роман-эпопея.',en:'An epic novel about the youth of the poet Abai Kunanbayev and life on the Kazakh steppe in the 19th century.'},
    '012': {ru:'Вторая книга эпопеи: Абай взрослеет, ищет свой голос и всё смелее спорит с несправедливостью.',kk:'Эпопеяның екінші кітабы: Абай есейіп, өз үнін іздейді және әділетсіздікке батыл қарсы тұрады.',en:'Book two of the epic: Abai grows up, finds his voice and stands up to injustice.'},
    '013': {ru:'Третья книга «Пути Абая» — зрелые годы поэта, ученики, новые идеи и тяжёлые испытания.',kk:'«Абай жолының» үшінші кітабы — ақынның кемел шағы, шәкірттері, жаңа идеялар мен ауыр сынақтар.',en:'Book three of “The Path of Abai”: the poet’s mature years, his students and hard trials.'},
    '014': {ru:'Заключительная книга эпопеи о жизни Абая и его времени.',kk:'Абайдың өмірі мен заманы туралы эпопеяның қорытынды кітабы.',en:'The final book of the epic about Abai and his time.'},
    '017': {ru:'Притча о пастухе Сантьяго, который отправляется за сокровищем и по дороге понимает, как важно слушать своё сердце и идти за мечтой.',kk:'Қазына іздеп сапарға шыққан бақташы Сантьяго туралы астарлы әңгіме: жүрегіңді тыңдап, арманыңа ұмтылудың маңызы туралы.',en:'A parable about Santiago, a shepherd who travels in search of treasure and learns to listen to his heart.'},
    '043': {ru:'Весёлая и трогательная повесть о неугомонном школьнике Кожа, который никак не может перестать попадать в истории. По ней снят знаменитый фильм.',kk:'Үнемі қызық оқиғаға тап болатын тентек оқушы Қожа туралы күлкілі әрі әсерлі повесть. Желісімен атақты фильм түсірілген.',en:'A funny, touching story about Kozha, a restless schoolboy who keeps getting into trouble. It became a famous film.'},
    '036': {ru:'Рассказ о волчонке, выросшем среди людей, но так и не ставшем ручным: история о природе, свободе и жестокости.',kk:'Адамдар арасында өссе де, қолға үйренбеген бөлтірік туралы әңгіме: табиғат, еркіндік және қатыгездік туралы.',en:'A story about a wolf cub raised among people that never becomes tame — about nature, freedom and cruelty.'},
    '006': {ru:'История волка-полукровки на Аляске времён золотой лихорадки: путь от дикости и недоверия к преданности.',kk:'Алтын безгегі кезіндегі Аляскада өскен будан қасқыр туралы: тағылықтан сенім мен адалдыққа дейінгі жол.',en:'A half-wolf’s journey in Gold Rush Alaska, from wildness and distrust to loyalty.'},
    '018': {ru:'Повесть о Дюйшене, который открыл в далёком аиле первую школу, и о его ученице Алтынай, чью жизнь он изменил.',kk:'Алыстағы ауылда алғашқы мектеп ашқан Дүйшен мен оның өмірін өзгерткен шәкірті Алтынай туралы повесть.',en:'The story of Düishen, who opened the first school in a remote village, and his student Altynai.'},
    '048': {ru:'Ранний рассказ Мухтара Ауэзова о трагической судьбе беззащитной девушки Газизы.',kk:'Мұхтар Әуезовтің қорғансыз қыз Ғазизаның қайғылы тағдыры туралы алғашқы әңгімелерінің бірі.',en:'An early story by Mukhtar Auezov about the tragic fate of a defenceless girl, Gaziza.'},
    '066': {ru:'Поэма о легендарном скакуне Кулагере и его хозяине — певце Акане-сери.',kk:'Аңыз тұлпар Құлагер мен оның иесі Ақан сері туралы поэма.',en:'A poem about the legendary racehorse Kulager and his owner, the singer Akan Seri.'},
    '045': {ru:'Первый казахский роман (1910) о девушке Жамал, которую выдают замуж против её воли.',kk:'Еркінен тыс күйеуге берілген Жамал туралы алғашқы қазақ романы (1910).',en:'The first Kazakh novel (1910), about Zhamal, a girl married off against her will.'},
    '067': {ru:'Роман о сильной и мудрой женщине Улпан, жене бия Есенея, опередившей своё время.',kk:'Өз заманынан озық туған ақылды да қайратты әйел — Есен бидің жары Ұлпан туралы роман.',en:'A novel about Ulpan, a strong and wise woman ahead of her time.'},
    '034': {ru:'Японская идея «икигай» — смысл, ради которого хочется просыпаться утром, и маленькие радости каждого дня.',kk:'«Икигай» — таңертең тұруға себеп болатын мән мен күнделікті кішкентай қуаныштар туралы жапон философиясы.',en:'The Japanese idea of ikigai — a reason to get up in the morning and small daily joys.'},
    '009': {ru:'Как человек разумный за несколько десятков тысяч лет прошёл путь от охоты и собирательства до мира технологий.',kk:'Ақылды адамның аңшылық пен терімшіліктен технологиялар әлеміне дейінгі жолы туралы.',en:'How Homo sapiens went from hunting and gathering to the world of technology.'},
    '028': {ru:'Семь привычек, которые помогают ставить цели, договариваться с людьми и управлять своим временем.',kk:'Мақсат қоюға, адамдармен келісуге және уақытты басқаруға көмектесетін жеті дағды.',en:'Seven habits that help you set goals, work with people and manage your time.'},
    '075': {ru:'Филеас Фогг заключает пари и отправляется в кругосветное путешествие ровно за 80 дней.',kk:'Филеас Фогг бәс тігіп, әлемді дәл 80 күнде айналып шығуға аттанады.',en:'Phileas Fogg makes a bet and sets off around the world in exactly 80 days.'},
    '025': {ru:'Роман-хроника о мосте через реку Дрину и судьбах людей, живших рядом с ним на протяжении четырёх веков.',kk:'Дрина өзені үстіндегі көпір мен төрт ғасыр бойы оның маңында өмір сүрген адамдар тағдыры туралы роман-шежіре.',en:'A chronicle of a bridge on the Drina and the people who lived beside it over four centuries.'},
    '044': {ru:'Детектив и история любви среди стамбульских художников-миниатюристов XVI века.',kk:'XVI ғасырдағы Стамбұл миниатюрашы суретшілері арасындағы детектив пен махаббат хикаясы.',en:'A mystery and love story among the miniature painters of 16th-century Istanbul.'},
    '021': {ru:'Автобиографическая повесть о детстве, семье и родной земле, где формируется характер.',kk:'Балалық шақ, отбасы және мінез қалыптасатын туған жер туралы өмірбаяндық повесть.',en:'An autobiographical story about childhood, family and the land where character is formed.'},
    '010': {ru:'Повесть о панфиловцах и Бауыржане Момышулы в битве за Москву осенью 1941 года.',kk:'1941 жылғы күзде Мәскеу түбіндегі шайқастағы панфиловшылар мен Бауыржан Момышұлы туралы повесть.',en:'A novel about Panfilov’s men and Baurzhan Momyshuly in the 1941 battle for Moscow.'},
    '020': {ru:'Повесть о трагической любви девушки Шуги.',kk:'Шұға есімді қыздың қайғылы махаббаты туралы повесть.',en:'A novella about the tragic love of a girl named Shuga.'},
    '016': {ru:'Исторический роман о казахском ханстве на рубеже XVI–XVII веков.',kk:'XVI–XVII ғасырлар тоғысындағы Қазақ хандығы туралы тарихи роман.',en:'A historical novel about the Kazakh Khanate at the turn of the 17th century.'},
    '074': {ru:'Исторический роман о XVIII веке и хане Абулхаире.',kk:'XVIII ғасыр мен Әбілқайыр хан туралы тарихи роман.',en:'A historical novel about the 18th century and Khan Abulkhair.'}
  },

  librarianNotes: {
    '017': {ru:'Короткая, но из тех, что перечитывают в разном возрасте. Отличный выбор, если давно ничего не читал.',kk:'Қысқа, бірақ әр жаста қайта оқитын кітап. Көптен бері ештеңе оқымаған болсаң — тамаша таңдау.',en:'Short, yet one you will reread at different ages. A great pick if you haven’t read in a while.'},
    '036': {ru:'Для тех, кто любит истории о природе.',kk:'Табиғат туралы әңгімелерді ұнататындарға.',en:'For readers who love nature stories.'},
    '043': {ru:'Самая смешная книга фонда — проверено пятиклассниками.',kk:'Қордағы ең күлкілі кітап — бесінші сыныптар тексерген.',en:'The funniest book on our shelves — tested by fifth-graders.'},
    '025': {ru:'Для старшеклассников, которым интересна история.',kk:'Тарихқа қызығатын жоғары сынып оқушыларына.',en:'For senior students who love history.'}
  },

  /* Page counts measured from the PDF files in books/ (only where the count was unambiguous).
     Used by «Что почитать?» to estimate reading time. Books without a count are not guessed. */
  /* picture books and lists with QR codes: always open as pages, not as plain text */
  pagesFirst: ['104','105','106','107','108','077','078','079','080','081','082','083','084','085','086','087','088','089','090','091','092','093','094','095','096','097','098','099','100','101','102','103'],
  pages: {'104':39,'105':11,'106':7,'107':52,'108':23,'082':4,'083':6,'084':5,'085':6,'086':3,'087':2,'088':4,'089':8,'090':6,'091':14,'092':56,'093':48,'094':11,'095':121,'096':78,'097':41,'098':11,'099':28,'100':24,'101':9,'102':26,'103':14,'077':21,'078':22,'079':9,'080':51,'081':51,'076':131,'003':15,'004':62,'006':100,'007':407,'017':106,'018':48,'020':18,'021':140,'025':24,'034':103,'036':33,'039':353,'042':111,'046':27,'048':30,'051':5,'057':281,'058':27,'062':24,'063':72,'067':288,'068':365,'069':200},

  /* Genre facet. Default genre comes from the catalog section; these lists refine section II. */
  genreOverride: {
    poetry: ['029','047','066'],
    historical: ['016','061','068','074']
  },

  /* Book of the day rotates daily through books that have an annotation. */
  bookOfDayPool: ['017','043','036','011','006','018','067','075','025','044','066','045','048','034','021','010'],

  /* Collections. `books` = file numbers of the school collection; `query` = rule over the whole catalog. */
  collections: [
    {id:'kazakh-classics',kind:'theme',title:{ru:'Казахская классика',kk:'Қазақ классикасы',en:'Kazakh classics'},lead:{ru:'Книги, с которых начинается казахская литература XX века.',kk:'XX ғасыр қазақ әдебиеті басталатын кітаптар.',en:'The books that shaped 20th-century Kazakh literature.'},books:['011','012','013','014','045','048','066','067','020','036','070']},
    {id:'school-life',kind:'theme',title:{ru:'О школе и детстве',kk:'Мектеп пен балалық шақ туралы',en:'School and growing up'},lead:{ru:'Истории про учеников, учителей и взросление.',kk:'Оқушылар, ұстаздар және есею туралы хикаялар.',en:'Stories about students, teachers and growing up.'},books:['043','018','032','021']},
    {id:'history',kind:'genre',title:{ru:'Исторические романы',kk:'Тарихи романдар',en:'Historical novels'},lead:{ru:'Ханы, батыры и сражения — история Казахстана в художественной прозе.',kk:'Хандар, батырлар мен шайқастар — көркем прозадағы Қазақстан тарихы.',en:'Khans, heroes and battles — Kazakh history in fiction.'},books:['016','074','061','068','010']},
    {id:'poetry',kind:'genre',title:{ru:'Поэзия',kk:'Поэзия',en:'Poetry'},lead:{ru:'Поэмы и стихи из школьного фонда.',kk:'Мектеп қорындағы поэмалар мен өлеңдер.',en:'Poems from the school collection.'},query:{genre:'poetry'}},
    {id:'growth',kind:'theme',title:{ru:'Саморазвитие и нон-фикшн',kk:'Өзін-өзі дамыту және танымдық',en:'Self-growth & non-fiction'},lead:{ru:'Про привычки, цели и то, как устроен мир.',kk:'Әдеттер, мақсаттар және әлемнің құрылысы туралы.',en:'About habits, goals and how the world works.'},books:['034','028','009','002','038']},
    {id:'fairy-tales',kind:'genre',title:{ru:'Сказки',kk:'Ертегілер',en:'Fairy tales'},lead:{ru:'Казахские, русские и зарубежные сказки — в фонде и онлайн.',kk:'Қазақ, орыс және шетел ертегілері — қорда және онлайн.',en:'Kazakh, Russian and world fairy tales — on the shelf and online.'},query:{section:'I'}},
    {id:'world-online',kind:'theme',title:{ru:'Мировая классика онлайн',kk:'Әлем классикасы онлайн',en:'World classics online'},lead:{ru:'Этих книг нет в школьном фонде, но их можно бесплатно прочитать у источника.',kk:'Бұл кітаптар мектеп қорында жоқ, бірақ дереккөзде тегін оқуға болады.',en:'Not in the school collection, but free to read at the source.'},query:{group:'II-foreign',kind:'online'}},
    {id:'age-1-3',kind:'age',title:{ru:'Для 1–3 классов',kk:'1–3 сыныптарға',en:'For grades 1–3'},lead:{ru:'Сказки и списки книг проекта «Детская библиотека».',kk:'«Балалар кітапханасы» жобасының ертегілері мен кітап тізімдері.',en:'Tales and book lists of the Children’s Library project.'},books:['104','105','077','078','079','080','081','082','083','084','085','086','087','088','089','090','091','092','093','094','095','096','097','098','099','100','101','102','103']},
    {id:'age-5-7',kind:'age',title:{ru:'Для 5–7 классов',kk:'5–7 сыныптарға',en:'For grades 5–7'},lead:{ru:'Ориентировочный список — уточняй у учителя.',kk:'Шамамен берілген тізім — мұғалімнен нақтыла.',en:'An approximate list — check with your teacher.'},query:{grade:'5-7'}},
    {id:'age-8-9',kind:'age',title:{ru:'Для 8–9 классов',kk:'8–9 сыныптарға',en:'For grades 8–9'},lead:{ru:'Ориентировочный список — уточняй у учителя.',kk:'Шамамен берілген тізім — мұғалімнен нақтыла.',en:'An approximate list — check with your teacher.'},query:{grade:'8-9'}},
    {id:'age-10-11',kind:'age',title:{ru:'Для 10–11 классов',kk:'10–11 сыныптарға',en:'For grades 10–11'},lead:{ru:'Ориентировочный список — уточняй у учителя.',kk:'Шамамен берілген тізім — мұғалімнен нақтыла.',en:'An approximate list — check with your teacher.'},query:{grade:'10-11'}},
    {id:'mood-adventure',kind:'mood',title:{ru:'Настроение: в путь',kk:'Көңіл күй: сапарға',en:'Mood: adventure'},lead:{ru:'Дороги, погони и испытания.',kk:'Жол, қуғын және сынақтар.',en:'Roads, chases and trials.'},query:{mood:'adventure'}},
    {id:'mood-cozy',kind:'mood',title:{ru:'Настроение: уютное',kk:'Көңіл күй: жайлы',en:'Mood: cozy'},lead:{ru:'Тёплые истории на вечер.',kk:'Кешке арналған жылы хикаялар.',en:'Warm stories for an evening.'},query:{mood:'cozy'}},
    {id:'mood-learn',kind:'mood',title:{ru:'Настроение: узнать новое',kk:'Көңіл күй: жаңа білім',en:'Mood: learn something'},lead:{ru:'Книги, после которых знаешь больше.',kk:'Оқығаннан кейін көбірек білетін кітаптар.',en:'Books that leave you knowing more.'},query:{mood:'learn'}},
    {id:'mood-wonder',kind:'mood',title:{ru:'Настроение: удивиться',kk:'Көңіл күй: таңғалу',en:'Mood: wonder'},lead:{ru:'Притчи, легенды и необычные миры.',kk:'Астарлы әңгімелер, аңыздар және ерекше әлемдер.',en:'Parables, legends and unusual worlds.'},query:{mood:'wonder'}}
  ],
  /* Mood rules (kept from the original book finder): title fragments of school-collection books. */
  moods: {
    adventure:['Қар қызы','Дарабоз','Қараш-қараш','Құлагер','Белый клык','80 күнде'],
    cozy:['Менің атым Қожа','Жусан иісі','Шұғаның белгісі','Ұшқан ұя','Ұлпан','Алғашқы ұстаз'],
    learn:['Адамзаттың қысқаша тарихы','Жасампаз жандардың 7 дағдысы','Икигай','Нәтижелі келіссөз','Педагогика'],
    wonder:['Мейірімді Асқар','Алхимик','Қар қызы','Дринадағы көпір','Үркер']
  },
  /* «Рекомендуем прочитать» on the home page: file numbers of real books from the school collection (books/). */
  homeRecommend: [
    {school:'017'},
    {school:'011'},
    {school:'018'},
    {school:'034'}
  ],

  /* Online books that can be read right on the site: text is loaded live from Wikisource (public domain / CC BY-SA).
     [wiki, page]: en = en.wikisource.org, ru = ru.wikisource.org, mul = wikisource.org (has Kazakh texts). */
  onlineRead: {
    "Grimms’ Fairy Tales":["en","Grimm's Household Tales, Volume 1"],
    "The Red Fairy Book":["en","The Red Fairy Book"],
    "Alice’s Adventures in Wonderland":["en","Alice's Adventures in Wonderland (1866)"],
    "The Adventures of Pinocchio":["en","The Adventures of Pinocchio (1904)"],
    "The Wonderful Wizard of Oz":["en","The Wonderful Wizard of Oz"],
    "Aesop’s Fables":["en","Three Hundred Æsop's Fables"],
    "English Fairy Tales":["en","English Fairy Tales"],
    "Қазақ ертегілері":["mul","Category:Қазақ халық ертегілері"],
    "Война и мир":["ru","Война и мир (Толстой)"],
    "Анна Каренина":["ru","Анна Каренина (Толстой)"],
    "Преступление и наказание":["ru","Преступление и наказание (Достоевский)"],
    "Братья Карамазовы":["ru","Братья Карамазовы (Достоевский)"],
    "Мёртвые души":["ru","Мёртвые души (Гоголь)"],
    "Вишнёвый сад":["ru","Вишнёвый сад (Чехов)"],
    "Pride and Prejudice":["en","Pride and Prejudice (1813)"],
    "The Adventures of Sherlock Holmes":["en","The Adventures of Sherlock Holmes (1892, US)"],
    "The Secret Garden":["en","The Secret Garden"],
    "Little Women":["en","Little Women"],
    "Treasure Island":["en","Treasure Island (1883)"],
    "The Jungle Book":["en","The Jungle Book (Century edition)"],
    "A Christmas Carol":["en","A Christmas Carol (1915)"],
    "The Call of the Wild":["en","The Call of the Wild (London)"],
    "Around the World in Eighty Days":["en","Around the World in Eighty Days (Towle)"],
    "The Time Machine":["en","The Time Machine (Heinemann text)"],
    "Anne of Green Gables":["en","Anne of Green Gables (1908)"],
    "Black Beauty":["en","Black Beauty"],
    "The Hound of the Baskervilles":["en","The Hound of the Baskervilles (Newnes, 1902)"],
    "The Wind in the Willows":["en","The Wind in the Willows (1908)"],
    "The Prince and the Pauper":["en","The Prince and the Pauper"],
    "The Railway Children":["en","The Railway Children"],
    "A Dictionary of Music and Musicians":["en","A Dictionary of Music and Musicians"],
    "Dictionary of Greek and Roman Antiquities":["en","A Dictionary of Greek and Roman Antiquities"],
    "Encyclopaedia Britannica · public-domain editions":["en","1911 Encyclopædia Britannica"],
    "The New Student’s Reference Work":["en","The New Student's Reference Work"],
    "The Catholic Encyclopedia":["en","Catholic Encyclopedia (1913)"],
    "The Nuttall Encyclopaedia":["en","The Nuttall Encyclopædia"],
    "The Outline of History":["en","The Outline of History"],
    "Bulfinch’s Mythology":["en","The Age of Fable"],
    "A Short History of the World":["en","A Short History of the World"],
    "The Story of Mankind":["en","The Story of Mankind"],
    "The Atlantic Monthly · archive":["en","The Atlantic Monthly"]
  },
  /* Russian translations of English online books (public domain, ru.wikisource.org). Titles marked «ДО» use pre-1918 spelling.
     For «Russian Fairy Tales» (Ralston's English translation) the Russian original — Afanasyev's collection — is used. */
  onlineReadRu: {
    "Alice’s Adventures in Wonderland":"Приключения Алисы в стране чудес (Кэрролл; Рождественская)",
    "The Adventures of Pinocchio":"Приключения Пиноккио (Коллоди)",
    "Aesop’s Fables":"Басни Эзопа",
    "Treasure Island":"Остров сокровищ (Стивенсон; Е. К.)/1886 (ВТ)",
    "The Jungle Book":"Книга джунглей",
    "The Secret Garden":"Таинственный сад (Бёрнетт)",
    "The Call of the Wild":"Зов предков (Лондон; Вершинина)",
    "The Prince and the Pauper":"Принц и нищий (Твен; Ясинский)",
    "Little Women":"Маленькие женщины или Детство четырех сестер (Олкотт)/ДО",
    "A Christmas Carol":"Рождественская песнь в прозе (Диккенс; Пушешников)/ДО",
    "The Hound of the Baskervilles":"Собака Баскервилей (Дойль; Ломиковская)",
    "The Time Machine":"Машина времени (Уэллс; Морозова)",
    "Russian Fairy Tales: A Choice Collection":"Народные русские сказки (Афанасьев)"
  },
  /* Online books whose PDF was copied into books/online/ from adebiportal.kz (public domain) — they open in the site reader. */
  onlineFiles: {
    "Абайдың қара сөздері":"online/abai-qara-sozderi.pdf",
    "Міржақып Дулатов шығармалары":"online/dulatov-shygarmalary.pdf",
    "Алты томдық шығармалар жинағы · 2-том":"online/aimauytov-2-tom.pdf",
    "«Қазақ» газеті · цифрлық топтама":"online/qazaq-gazeti.pdf"
  },
  /* Online items that are also in the school collection: «read» opens the school file. */
  onlineToSchool: {"Абай жолы · 1-кітап":"011","Тар кезең":"059"},

  /* «Путь чтения»: reading levels. Assigned by the content of each work (what it is about and who it was written for),
     not by genre or title alone. Approximate — the librarian can move a book by editing these lists.
     School books are file numbers ('043'), online books are titles from online-catalog.js.
     Books not listed here have no level yet and are shown as such. */
  levels: {
    junior: ['104','105','077','078','079','080','081','082','083','084','085','086','087','088','089','090','091','092','093','094','095','096','097','098','099','100','101','102','103','042','051','064',
      "Қазақ ертегілері","Russian Fairy Tales: A Choice Collection","Russian Fairy Tales from the Skazki of Polevoi","Grimms’ Fairy Tales","The Red Fairy Book","Alice’s Adventures in Wonderland","The Adventures of Pinocchio","The Wonderful Wizard of Oz","Aesop’s Fables","English Fairy Tales"],
    middle: ['106','107','108','006','015','018','021','032','036','043','075',
      "Treasure Island","The Jungle Book","The Secret Garden","Black Beauty","The Call of the Wild","Around the World in Eighty Days","The Wind in the Willows","The Prince and the Pauper","The Railway Children","Little Women","Anne of Green Gables","A Christmas Carol","St. Nicholas Magazine · archive"],
    senior: ['009','010','011','012','013','014','016','017','020','025','029','041','045','048','066','067','068','070','074',
      "Абай жолы · 1-кітап","Абайдың қара сөздері","Міржақып Дулатов шығармалары","Pride and Prejudice","The Adventures of Sherlock Holmes","The Hound of the Baskervilles","The Time Machine","Война и мир","Преступление и наказание","Мёртвые души","Вишнёвый сад","A Short History of the World","The Story of Mankind","Bulfinch’s Mythology"],
    adult: ['002','003','019','024','028','034','038','044','054','076','056','057','063',
      "Анна Каренина","Братья Карамазовы","The Outline of History","A Dictionary of the English Language","A Dictionary of Music and Musicians","Dictionary of Greek and Roman Antiquities","The Century Dictionary","Encyclopaedia Britannica · public-domain editions","The New Student’s Reference Work","The Catholic Encyclopedia","The Nuttall Encyclopaedia","The Atlantic Monthly · archive","Chronicling America · historical newspapers","«Қазақ» газеті · цифрлық топтама"]
  },

  /* School identity (from the school building sign). */
  school: {
    name: {ru:'Мектеп-гимназия №69 имени Кемеля Акишева',kk:'Кемел Ақышев атындағы №69 мектеп-гимназия',en:'Kemel Akishev School-Gymnasium No. 69'},
    libraryOf: {ru:'Библиотека мектеп-гимназии №69 имени Кемеля Акишева',kk:'Кемел Ақышев атындағы №69 мектеп-гимназияның кітапханасы',en:'The library of Kemel Akishev School-Gymnasium No. 69'},
    photo: 'assets/photos/school-69.webp'
  },

  /* About the library — FILLED IN BY THE SCHOOL. Leave null until the data is confirmed.
     Examples of the expected shape:
       hours: [['08:30','17:00'],['08:30','17:00'],['08:30','17:00'],['08:30','17:00'],['08:30','16:00'],null,null]   // Mon…Sun, null = closed
       rules: {ru:['Книги выдаются на 14 дней.', '…'], kk:[…], en:[…]}
       contacts: {room:'2 этаж, каб. 201', phone:'+7 …', email:'library@…'}
       librarian: {name:'…', role:{ru:'Библиотекарь',kk:'Кітапханашы',en:'Librarian'}} */
  /* About the library. Hours come from the school: Mon–Fri 9:00–17:00, Sat–Sun closed,
     the last day of every month is a cleaning day (the library is closed). */
  library: {
    hours: [['09:00','17:00'],['09:00','17:00'],['09:00','17:00'],['09:00','17:00'],['09:00','17:00'],null,null],
    cleaningDay: 'last',   // the last day of each month the library is closed for cleaning
    /* rules for readers, taken from the library regulations (Кітапхана ережесі, points 1.2, 3.9, 3.10, 3.18, 4.11, 5.1.3) */
    rules: {
      kk:['Кітапхана қоры мектеп әкімшілігіне, ұстаздарға, оқушылар мен ата-аналарға еркін қолжетімді.',
          'Кітапхана абонемент және оқу залы арқылы қызмет көрсетеді.',
          'Кітапханашы ақпаратты таңдау мен іздеуге кеңес беріп, көмектеседі.',
          'Кітап көрмелері, кітап талқылау, оқырман конференциялары, әдеби кештер мен викториналар өтеді.',
          'Айына бір рет санитариялық күн өтеді — бұл күні кітапхана оқырмандарға қызмет көрсетпейді.',
          'Кітапханаға келтірілген залал кітапхананы пайдалану қағидаларына сәйкес өтеледі.'],
      ru:['Фонд библиотеки открыт для администрации школы, учителей, учеников и родителей.',
          'Библиотека работает как абонемент (книги на дом) и читальный зал.',
          'Библиотекарь помогает подобрать и найти нужную информацию.',
          'Проходят книжные выставки, обсуждения книг, читательские конференции, литературные вечера и викторины.',
          'Раз в месяц — санитарный день: в этот день библиотека не обслуживает читателей.',
          'Ущерб, причинённый библиотеке, возмещается по правилам пользования библиотекой.'],
      en:['The collection is open to the school administration, teachers, students and parents.',
          'The library lends books to take home and has a reading room.',
          'The librarian helps you choose and find the information you need.',
          'There are book exhibitions, book discussions, reader conferences, literary evenings and quizzes.',
          'Once a month there is a cleaning day when the library does not serve readers.',
          'Damage to library property is compensated according to the library rules.']
    },
    contacts: {phone:'8 707 487 23 09', email:'zul89zul1989@gmail.com'},
    librarian: {name:'Серғали Жұлдызхан', role:{kk:'Кітапхана меңгерушісі',ru:'Руководитель библиотеки',en:'Head of the library'}}
  },

  /* «О библиотеке» as a tree: the library at the top, seven branches below.
     Each branch has a short intro; photos and videos say which branches they belong to.
     Instagram videos load only when someone presses «Смотреть». Add new items freely. */
  aboutBranches: [
    {id:'school',  icon:'columns',  name:'Мектеп',            sub:{ru:'Школа',en:'School'},
      text:{ru:'Мектеп-гимназия №69 имени Кемеля Акишева в Астане. Здесь проходят встречи с писателями, актёрами и интересными людьми.',kk:'Астанадағы Кемел Ақышев атындағы №69 мектеп-гимназия. Мұнда жазушылармен, актерлермен және қызықты адамдармен кездесулер өтеді.',en:'Kemel Akishev School-Gymnasium No. 69 in Astana. It hosts meetings with writers, actors and other interesting guests.'}},
    {id:'teacher', icon:'cap',      name:'Кемел ұстаз',       sub:{ru:'Учитель',en:'Teachers'}, link:'https://www.instagram.com/kemelustazz/',
      text:{ru:'Встречи и тренинги для учителей: в проекте Kemel Talks педагоги делятся опытом и вдохновением.',kk:'Мұғалімдерге арналған кездесулер мен тренингтер: Kemel Talks жобасында педагогтар тәжірибесі мен шабытымен бөліседі.',en:'Meetings and trainings for teachers: in Kemel Talks educators share experience and inspiration.'}},
    {id:'student', icon:'star',     name:'Оқушы',             sub:{ru:'Ученик',en:'Students'},
      text:{ru:'Для учеников — квизы по прочитанным книгам и встречи с авторами.',kk:'Оқушыларға — оқылған кітаптар бойынша квиздер мен авторлармен кездесулер.',en:'For students — quizzes on the books they read and meetings with authors.'}},
    {id:'library', icon:'book',     name:'Кітапхана',         sub:{ru:'Библиотека',en:'Library'},
      text:{ru:'Книги фонда, чтение онлайн, буккроссинг и литературные встречи.',kk:'Қордағы кітаптар, онлайн оқу, буккроссинг және әдеби кездесулер.',en:'The collection, online reading, book-crossing and literary meetings.'}},
    {id:'kids',    icon:'balloon',  name:'Балалар кітапханасы', sub:{ru:'Детская библиотека',en:'Children’s library'},
      text:{ru:'Новости и объявления детской библиотеки.',kk:'Балалар кітапханасының жаңалықтары мен хабарландырулары.',en:'News and announcements of the children’s library.'}},
    {id:'nation',  icon:'stack',    name:'Кітап оқитын ұлт',  sub:{ru:'Читающая нация',en:'Reading Nation'},
      text:{ru:'Школа участвует в проекте «Кітап оқитын ұлт»: квизы, семейные книжные вечера, буккроссинг.',kk:'Мектеп «Кітап оқитын ұлт» жобасына қатысады: квиздер, отбасылық кітап кештері, буккроссинг.',en:'The school takes part in the «Кітап оқитын ұлт» project: quizzes, family book evenings, book-crossing.'}},
    {id:'parents', icon:'user',     name:'Ата-аналар',        sub:{ru:'Родители',en:'Parents'},
      text:{ru:'Семейные книжные вечера: родители и дети читают и обсуждают книги одной командой.',kk:'Отбасылық кітап кештері: ата-ана мен бала кітапты бір команда болып оқып, талқылайды.',en:'Family book evenings: parents and children read and discuss books as one team.'}}
  ],
  aboutMedia: [
    {type:'video', src:'assets/video/library-1.mp4', poster:'assets/video/library-1.jpg', dur:'2:10', branches:['library','kids'],
      title:{ru:'Детская библиотека — центр воспитания читателя',kk:'Балалар кітапханасы — оқырман тәрбиесінің орталығы',en:'The children’s library — where readers grow'}},
    {type:'video', src:'assets/video/library-2.mp4', poster:'assets/video/library-2.jpg', dur:'1:42', branches:['library'],
      title:{ru:'Будни и события библиотеки',kk:'Кітапхана күнделігі мен шаралары',en:'Everyday life and events in the library'}},
    {type:'reel', id:'DfkO3ARgzF0', by:'tolegenova.banu', branches:['school'],
      title:{ru:'«Бүгінгі қонақ – ертеңгі шабыт беруші»: актёры театра им. Ә. Мамбетова',kk:'«Бүгінгі қонақ – ертеңгі шабыт беруші»: Ә. Мәмбетов театрының актерлері',en:'«Бүгінгі қонақ – ертеңгі шабыт беруші»: actors of the Mambetov theatre'}},
    {type:'photo', src:'assets/events/theatre-meeting.jpg', branches:['school'],
      title:{ru:'Встреча «Бүгінгі қонақ – ертеңгі шабыт беруші»',kk:'«Бүгінгі қонақ – ертеңгі шабыт беруші» кездесуі',en:'The meeting «Бүгінгі қонақ – ертеңгі шабыт беруші»'}},
    {type:'photo', src:'assets/events/teachers-and-guests.jpg', branches:['school','teacher'],
      title:{ru:'Учителя и гости встречи',kk:'Ұстаздар мен кездесу қонақтары',en:'Teachers and guests of the meeting'}},
    {type:'reel', id:'DXo8ARnAu92', by:'kemelustazz', branches:['teacher'],
      title:{ru:'Kemel Talks: «Позитивті мұғалім» — педагог-тренер Саят Ибраимов',kk:'Kemel Talks: «Позитивті мұғалім» — педагог-тренер Саят Ибраимов',en:'Kemel Talks: «Позитивті мұғалім» — teacher trainer Sayat Ibraimov'}},
    {type:'photo', src:'assets/events/ulan-erkinbay-meeting.jpg', branches:['student'],
      title:{ru:'Гость — Ұлан Еркінбай: «ЖИ мен кітаптың қақтығысы»',kk:'Қонақ — Ұлан Еркінбай: «ЖИ мен кітаптың қақтығысы»',en:'Guest Ulan Yerkinbay: «ЖИ мен кітаптың қақтығысы» (AI and the book)'}},
    {type:'reel', id:'DgXwuJMivva', by:'kemelustazz', branches:['student','nation'],
      title:{ru:'Квиз для 9–10 классов по «Қарғын» Дулата Исабекова',kk:'9–10 сыныптарға Дулат Исабековтің «Қарғын» шығармасы бойынша QUIZ',en:'A quiz for grades 9–10 on Dulat Issabekov’s «Қарғын»'}},
    {type:'reel', id:'De3awd3CJEe', by:'kemelustazz', branches:['library','nation'],
      title:{ru:'«Саған кітап арнаймын»: буккроссинг с молодым писателем',kk:'«Саған кітап арнаймын»: жас жазушымен bookcrossing',en:'«Саған кітап арнаймын»: book-crossing with a young writer'}},
    {type:'reel', id:'DXhFKMkgrFt', by:'kemelustazz', branches:['library'],
      title:{ru:'«Әдебиет – адам жанының айнасы»: встреча с поэтами и писателями',kk:'«Әдебиет – адам жанының айнасы»: ақын-жазушылармен кездесу',en:'«Әдебиет – адам жанының айнасы»: meeting poets and writers'}},
    {type:'reel', id:'Df45zIACA3d', by:'kemelustazz', branches:['parents','nation'],
      title:{ru:'Семейный книжный вечер по «Дермене» Дулата Исабекова',kk:'Дулат Исабековтің «Дермене» шығармасы бойынша отбасылық кітап кеші',en:'A family book evening on Dulat Issabekov’s «Дермене»'}},
    {type:'reel', id:'Df7M86kCqni', by:'kemelustazz', branches:['parents','nation'],
      title:{ru:'Семейный книжный вечер: пожелания мам',kk:'Отбасылық кітап кеші: аналардың тілектері',en:'Family book evening: wishes from the mothers'}}
  ],

  /* News and events are added by the librarian in the panel (#/admin/news) and stored in Supabase.
     type: library | school | meeting | contest. date: YYYY-MM-DD. image is optional. */
  news: []
};

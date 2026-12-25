/* qytaphana69 — school library site. Plain JS, no build step, no server.
   Everything personal (favourites, ratings, reading marathon) is stored only in localStorage. */
(() => {
'use strict';

/* ================================================================== i18n */
const T = {
ru:{
  allBooks:'Все книги',tab_I:'Сказки',tab_II:'Художественные книги',tab_III:'Справочники',tab_IV:'Журналы',tab_V:'Учебники',catLead:'Найди книгу по названию или автору',filtersBtn:'Фильтры',filterLevel:'Ступень',
  pathTitleShort:'Путь чтения',pathQuickHint:'Книги для твоего возраста',pathTitle:'Путь чтения',pathLead:'Четыре остановки — от первых сказок до книг для взрослых. Выбери свою.',pathStop:'Остановка',pathCount:(a,b)=>`${a} в фонде · ${b} онлайн`,pathStatFund:'в фонде',pathStatOnline:'онлайн-книг и ресурсов',pathStatLevels:'ступени чтения',pathHint:'Выбери остановку, чтобы открыть её книги',pathNote:n=>`Ступени указаны ориентировочно, по содержанию книг. ${n} материалов пока без ступени — библиотекарь может добавить их в catalog-meta.js.`,
  lvl_junior:'Для младших классов',lvl_middle:'Для среднего звена',lvl_senior:'Для старшего звена',lvl_adult:'Для взрослых',lvlHint_junior:'1–4 класс',lvlHint_middle:'5–8 класс',lvlHint_senior:'9–11 класс',lvlHint_adult:'Учителя и родители',
  lvlLead_junior:'Сказки, добрые истории и первые самостоятельные книги.',lvlLead_middle:'Приключения, дружба, школа и взросление.',lvlLead_senior:'Классика, история и книги, над которыми хочется думать.',lvlLead_adult:'Нон-фикшн, справочники и книги для учителей и родителей.',
  mkTitle:'Школьная библиотека',mkSub:'Мир книг и открытий',mkCatFiction:'Художественная',mkCatEdu:'Учебная',mkCatSci:'Научная',mkCatHist:'История',mkRec:'Рекомендуем прочитать',versionsTitle:'Версии файла',versionN:'Версия',introHint:'Нажми на книгу, чтобы открыть библиотеку',introWelcome:'Добро пожаловать',introSkip:'Пропустить',stWish:'Уточнить у библиотекаря',wishTitle:'Пока нет в каталоге сайта',wishHint:'Наличие этой книги уточни у библиотекаря.',
  skip:'Перейти к содержимому',brandSub:'Школьная библиотека',navHome:'Главная',navCatalog:'Каталог',navCollections:'Подборки',navMarathon:'Марафон',navNews:'Новости',navAbout:'О библиотеке',search:'Поиск',menu:'Меню',
  heroEyebrow:'Сәлем, оқырман! · Привет, читатель!',heroTitle:'Твоя следующая <em>история</em> начинается здесь',heroLead:'Ищи книги, читай онлайн и участвуй в марафоне чтения.',heroSearchPh:'Найти книгу',findBook:'Найти книгу',
  statFund:'книг в школьном фонде',statOnline:'онлайн-книг и ресурсов',statSections:'разделов каталога',
  quickCatalog:'Каталог',quickCatalogHint:'Разделы I–V, поиск и фильтры',quickCollections:'Подборки',quickCollectionsHint:'По теме, возрасту и настроению',quickMarathon:'Марафон чтения',quickMarathonHint:'8 минут каждый день',quickPicker:'Что почитать?',quickPickerHint:'Подбор по жанру и настроению',
  bodLabel:'Книга дня',pickMore:'Ещё советует библиотекарь',moreAbout:'Карточка книги',
  trendingTitle:'Сейчас читают',trendingLead:'Книги, о которых говорят в школе.',newTitle:'Новые поступления',newLead:'Последние книги, добавленные в школьный фонд.',seeAll:'Смотреть все',
  collectionsTitle:'Подборки',collectionsLead:'Книги по теме, жанру, возрасту и настроению.',allCollections:'Все подборки',
  kind_theme:'По теме',kind_genre:'По жанру',kind_age:'По возрасту',kind_mood:'По настроению',
  collEmpty:'В этой подборке пока нет книг. Загляни в каталог — там есть всё, что уже добавлено.',collCount:(a,b)=>`${a} в школьном фонде · ${b} онлайн`,
  programTitle:'Книги по школьной программе',programLead:'Выбери свой класс.',grade57:'5–7 класс',grade89:'8–9 класс',grade1011:'10–11 класс',programNote:'Список ориентировочный — уточняй у учителя литературы.',
  genresTitle:'Найди свой раздел',genresLead:'Пять разделов библиотеки — от сказок до учебников.',
  pickerTitle:'Что почитать?',pickerLead:'Нажми, для кого и чего хочется, — книга появится сразу.',pickerFor:'Для кого книга?',pickerWant:'Чего хочется?',pkAnyone:'Для всех',moodAll:'Что угодно',pickerMore:'Ещё варианты',pickerMood:'Настроение',pickerTime:'Время',pickerGo:'Подобрать',pickerAnother:'Другой вариант',pickerNote:'Время чтения оценивается по числу страниц PDF там, где оно известно.',pickerMatches:n=>`Подходит: ${n}`,pickerNone:'Под эти параметры книги не нашлось. Попробуй изменить жанр, настроение или время — или открой каталог.',pickerReset:'Изменить параметры',pickerStart:'Выбери параметры и нажми «Подобрать».',
  moodAny:'Любое',moodWonder:'Удивиться',moodAdventure:'Отправиться в путь',moodLearn:'Узнать новое',moodCozy:'Почитать уютное',
  timeAny:'Любое',timeShort:'Короткая — на вечер',timeMedium:'Средняя — на неделю',timeLong:'Большая — на месяц',pagesN:n=>`${n} стр.`,
  newsTitle:'Новости и события',newsLead:'Объявления библиотеки, школьные новости, встречи и конкурсы.',newsAll:'Все',news_library:'Библиотека',news_school:'Школа',news_meeting:'Встречи',news_contest:'Конкурсы',newsEmpty:'В этой категории пока нет записей.',readMore:'Подробнее',sample:'Пример',
  marathonTitle:'Марафон «8 минут чтения каждый день»',marathonLead:'Включи таймер и читай. День засчитывается, только когда выбранное время полностью истекло.',
  timerMinutesLabel:'Сколько минут',timerBook:'Книга (необязательно)',timerNoBook:'Без выбора книги',timerStart:'Начать',timerPause:'Пауза',timerResume:'Продолжить',timerReset:'Сбросить',
  timerInvalid:'Укажи от 1 до 180 минут.',timerDone:'Готово! День засчитан — так держать.',timerDoneAgain:'Сессия завершена. Сегодняшний день уже был засчитан раньше.',timerRestored:t=>`Таймер остановлен после обновления страницы. Осталось ${t} — нажми «Продолжить».`,timerPausedInfo:'На паузе — время не засчитывается.',
  msTodayDone:'Цель на сегодня выполнена',msTodayTodo:'Сегодня цель ещё не выполнена',msDays:'дней выполнено',msStreak:'дней подряд',msMinutes:'минут сегодня',timerNote:'Прогресс хранится только на этом устройстве. Мы не собираем имена и другие личные данные.',weekdaysShort:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],
  aboutTitle:'О библиотеке',aboutLead:'Библиотека',hoursTitle:'Часы работы',rulesTitle:'Правила',contactsTitle:'Контакты',librarianTitle:'Библиотекарь',toFill:'Заполнит школа',
  hoursEmpty:'Часы работы уточняются — их добавит библиотекарь.',rulesEmpty:'Правила выдачи книг будут опубликованы после согласования со школой.',contactsEmpty:'Контакты библиотеки появятся здесь после подтверждения школой.',librarianEmpty:'Информация о библиотекаре будет добавлена школой.',
  room:'Где находится',phone:'Телефон',email:'Эл. почта',openNow:'Сейчас открыто',closedNow:'Сейчас закрыто',until:t=>`до ${t}`,dayOff:'Выходной',today:'сегодня',
  days:['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'],
  faqTitle:'Частые вопросы',faq1:'Как найти нужную книгу?',faq1a:'Введи название или автора в поиске на главной или открой каталог. Фильтры помогут выбрать раздел, жанр и язык.',faq2:'Как взять книгу домой?',faq2a:'Если у книги отметка «Есть в школьной библиотеке», подойди к библиотекарю — он подскажет, как её получить.',faq3:'Как предложить книгу или идею?',faq3a:'Заполни форму внизу главной страницы. В бета-версии она ничего не отправляет — это макет для обсуждения.',faq4:'Можно ли читать книги онлайн?',faq4a:'Да, если у книги есть кнопка «Читать онлайн». Материалы с отметкой «Только онлайн» открываются на сайте источника.',
  ideaTitle:'Предложи книгу или идею',ideaLead:'Чего не хватает библиотеке? Напиши — библиотекарь прочитает твоё предложение.',ideaLabel:'Тема',ideaText:'Сообщение',ideaBook:'Предложить книгу',ideaEvent:'Предложить событие',ideaFeature:'Предложить функцию',ideaOther:'Другое',ideaPlaceholder:'Напиши пару слов — что было бы полезно? Имя и контакты указывать не нужно.',sendIdea:'Отправить идею',formToast:'Спасибо! Предложение отправлено библиотекарю.',formFail:'Не получилось отправить. Проверьте интернет и попробуйте ещё раз.',formWait:'Подождите минуту перед следующим предложением.',formEmpty:'Напиши хотя бы пару слов.',
  backTop:'Наверх',
  catTitle:'Каталог книг',catTotal:(a,b,c)=>`${a} книг в школьном фонде · ${b} онлайн-книг · ${c} цифровых ресурсов`,catSearch:'Название или автор',allSections:'Все разделы',allSubs:'Все',filterGenre:'Жанр',filterLang:'Язык',filterAvail:'Наличие',filterGrade:'Класс',any:'Любой',anyAvail:'Все',availFund:'В школьном фонде',availOnline:'Только онлайн',reset:'Сбросить',
  found:n=>`Найдено: ${n} ${plural(n,['книга','книги','книг'])}`,nothing:'Ничего не нашлось. Попробуй другое название или автора, сбрось фильтры или загляни в подборки.',catNote:'Книги с отметкой «Онлайн · читать на сайте» открываются прямо здесь — текст загружается с Викитеки. Материалы «Только онлайн» открываются на сайте источника.',
  g_fairy:'Сказки',g_prose:'Художественная проза',g_poetry:'Поэзия',g_historical:'Исторический роман',g_nonfiction:'Нон-фикшн и справочники',g_dictionary:'Словари',g_encyclopedia:'Энциклопедии',g_periodical:'Периодика',g_textbook:'Учебники',
  langKk:'Қазақша',langRu:'Русский',langEn:'English',
  acctSignIn:'Войти',acctProfile:'Профиль',acctLogin:'Вход',acctSignup:'Регистрация',acctLater:'Не сейчас',acctPrivacy:'Мы храним только имя пользователя, почту и ваш прогресс чтения. Пароль хранится в зашифрованном виде и не виден библиотеке.',acctInfoTitle:'Вход скоро появится',acctInfo:'Вход и синхронизация заработают, когда школа подключит сервер. Пока избранное и прогресс чтения сохраняются на этом устройстве.',acctLoginTitle:'Войти в библиотеку',acctSignupTitle:'Создать аккаунт',acctEmail:'Электронная почта',acctPassword:'Пароль',acctUsername:'Имя пользователя',acctUsernameHint:'3–20 символов: буквы, цифры, «_» или «.»',acctPasswordHint:'Пароль — не меньше 8 символов',acctConsent:'Мне есть 14 лет, или родители разрешили мне зарегистрироваться',acctForgot:'Забыли пароль?',acctForgotTitle:'Восстановить пароль',acctSendLink:'Отправить ссылку',acctNewPassTitle:'Новый пароль',acctNewPass:'Новый пароль',acctSave:'Сохранить',acctNotReady:'Вход пока не подключён.',acctWait:'Подождите…',acctWelcome:'Готово! Вы вошли.',acctBadUsername:'Имя пользователя: 3–20 символов — буквы, цифры, «_» или «.»',acctNeedConsent:'Поставьте галочку согласия.',acctTaken:'Это имя пользователя уже занято — придумайте другое.',acctCheckMail:'Мы отправили письмо на вашу почту. Подтвердите её по ссылке и войдите.',acctLinkSent:'Ссылка для смены пароля отправлена на почту.',acctSaved:'Пароль изменён.',acctWrong:'Неверная почта или пароль.',acctEmailUsed:'Эта почта уже зарегистрирована — войдите.',acctConfirmFirst:'Сначала подтвердите почту по ссылке из письма.',acctTooMany:'Слишком много попыток. Попробуйте чуть позже.',acctNetwork:'Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.',acctProfileOut:'Войдите, чтобы избранное и место в каждой книге сохранялись на любом устройстве.',acctStatBooks:'книг в чтении',acctSynced:'Прогресс сохраняется в аккаунте — продолжайте с любого устройства.',acctSignOut:'Выйти',acctBye:'Вы вышли из аккаунта',acctDeleteNote:'Чтобы удалить аккаунт, обратитесь к библиотекарю.',askFav:'Чтобы добавлять книги в избранное, войдите или зарегистрируйтесь.',askRate:'Чтобы ставить оценки, войдите или зарегистрируйтесь.',askMarathon:'Чтобы участвовать в марафоне чтения, войдите или зарегистрируйтесь.',askRead:'Войдите, чтобы сайт запоминал, где вы остановились, — и продолжайте с любого устройства.',

  contTitle:'Продолжить чтение',contLead:'Книги, которые вы начали читать на этом устройстве.',contPage:(a,b)=>`Стр. ${a} из ${b}`,contChapter:(a,b)=>`Глава ${a} из ${b}`,contStarted:'Только начали',contGo:'Продолжить',
  readHere:'Можно читать на сайте',readHereWs:'Текст загружается с Викитеки — без регистрации.',readHereSchool:'Эта книга есть в школьном фонде — откроется её файл.',readHereEmbed:'Сайт источника откроется прямо здесь, внутри библиотеки.',readHereFile:'Копия файла сохранена на сайте — откроется сразу.',readHereBtn:'Читать на сайте',pdfText:'Текст',pdfPages:'Страницы',pdfNoText:'В этом файле нет распознанного текста — только изображения страниц',pdfFromStart:'↑ Читать с начала',readRu:'Читать на русском',readOrig:'Оригинал (English)',wsToRu:'На русском',wsToOrig:'Оригинал',availRead:'Можно читать на сайте',stReadHere:'Онлайн · читать на сайте',wsToc:'Оглавление',wsPrev:'Предыдущая глава',wsNext:'Следующая глава',wsBack:'Назад',wsSource:'Текст: Викитека (общественное достояние / CC BY-SA).',wsOpen:'Открыть на Викитеке',wsError:'Не удалось загрузить текст. Проверь подключение к интернету и попробуй ещё раз.',wsRetry:'Попробовать снова',wsSmaller:'Уменьшить текст',wsBigger:'Увеличить текст',wsLoading:'Загружаем текст…',wsChapters:n=>`Глав: ${n}`,
  stFund:'Есть в библиотеке',stOnline:'Только онлайн',stResource:'Онлайн-ресурс',
  back:'Назад',fmt:'Формат',langLabel:'Язык',sectionLabel:'Раздел',genreLabel:'Жанр',gradeLabel:'Класс (ориентировочно)',pagesLabel:'Страниц',sourceLabel:'Источник',availTitle:'Наличие',
  inLibrary:'Есть в школьной библиотеке',inLibraryHint:'Спроси у библиотекаря, как её взять.',eVersion:'Электронная версия',eVersionHint:'Можно читать на сайте.',notInLibrary:'В школьном фонде нет',notInLibraryHint:'Можно попросить библиотекаря рассмотреть покупку.',onlineAt:'Только онлайн',
  readOnline:'Читать онлайн',openSource:'Открыть у источника',copyLink:'Скопировать ссылку',copied:'Ссылка скопирована',related:'Ещё из этого раздела',authorCheck:'автора уточнить',noAbout:'Описание пока не добавлено.',
  favAdd:'В избранное',favOn:'В избранном',favAdded:'Добавлено в избранное',favRemoved:'Убрано из избранного',favTitle:'Избранное',favLead:'Книги, которые ты отметил. Список хранится только на этом устройстве.',favEmpty:'Здесь пока пусто. Открой любую книгу и нажми «В избранное».',favRemove:'Убрать',
  rateTitle:'Твоя оценка',rateNote:'Оценка сохраняется только на этом устройстве и никому не отправляется. Общие отзывы появятся, когда школа подключит сервер с модерацией.',rateClear:'Сбросить оценку',rateSaved:n=>`Оценка ${n} из 5 сохранена на этом устройстве`,
  searchPlaceholder:'Название или автор',searchAll:n=>`Все результаты в каталоге · ${n}`,searchEmpty:'Ничего не нашлось. Попробуй написать иначе.',searchTry:'Попробуй',searchHint:'↑↓ — выбрать · Enter — открыть · Esc — закрыть',
  readerLoading:'Загружаем книгу…',readerNote:'Скачивание на сайте не предусмотрено, но браузер может позволить сохранить открытый документ.',readerMobile:'На некоторых телефонах PDF не показывается внутри страницы. Тогда открой книгу на компьютере или спроси бумажную версию в библиотеке.',readerFailTitle:'Не получилось открыть книгу',readerFail:'Файл не загрузился. Попробуй позже или вернись к карточке книги.',readerNoTextTitle:'Онлайн-версии пока нет',readerNoText:'Электронный текст этой книги ещё не добавлен на сайт. Её можно спросить в библиотеке.',modeTitle:'Оформление',modeChoose:'Выберите версию сайта',modeKids:'Детская версия',modeKidsSub:'Яркие обои и весёлое оформление',modeAdult:'Взрослая версия',modeAdultSub:'Строго и спокойно, без обоев',modeAdultNote:'Во взрослой версии обоев нет: спокойный фон и строгое оформление.',wallTitle:'Обои',wallSub:'Выберите фон для сайта — он сохранится на этом устройстве.',wallNone:'Без обоев',vidEyebrow:'Видео',vidTitle:'Библиотека в кадре',vidPlay:'Смотреть видео',vid1Title:'Детская библиотека — центр воспитания читателя',vid1Sub:'Презентация библиотеки',vid2Title:'Будни и события библиотеки',vid2Sub:'Видео из библиотеки',navClasses:'Списки для класса',navClassesShort:'Списки',quickClassesHint:'Книги от учителей',bmWatch:'Смотреть',bpMore:'Подробнее',bpOpen:'Открыть',bpHere:'Открыть здесь',bpDoc:'Открыть документ (PDF)',bpEmpty:'Здесь скоро появятся новости.',bpAdd:'Добавить запись',bpEditSec:'Изменить раздел',bpEdit:'Изменить',bmOpenIg:'Открыть в Instagram',cleaningNote:'Последний день каждого месяца — санитарный день, библиотека закрыта.',cleaningToday:'Сегодня санитарный день',pkTitle:'Путь<br>к знаниям',pkLead:'Библиотека мектеп-гимназии №69 имени Кемеля Акишева: книги фонда, чтение онлайн, буккроссинг и литературные встречи.',pkPhotoAria:'Библиотека школы: стена с надписью, витрина с книгами и пуфы с казахским орнаментом',pkC1:'Книг<br>в школьном<br>фонде',pkT1:'ЕСТЬ В БИБЛИОТЕКЕ',pkC2:'Онлайн-<br>книги',pkT2:'ЧИТАЙ НА САЙТЕ',pkC3:'Цифровых<br>ресурсов',pkT3:'УЧИМСЯ И РАСТЁМ',pkC4:'Книги<br>в каталоге',pkT4:'НАЙДИ СВОЮ КНИГУ',pkC5:'Разделов<br>библиотеки',pkT5:'ОТ СКАЗОК ДО УЧЕБНИКОВ',toCard:'Вернуться к карточке книги',close:'Закрыть',notFound:'Книга не найдена',notFoundText:'Возможно, ссылка устарела. Найди книгу в каталоге.',
  units:n=>plural(n,['книга','книги','книг'])
},
kk:{
  allBooks:'Барлық кітап',tab_I:'Ертегілер',tab_II:'Көркем кітаптар',tab_III:'Анықтамалықтар',tab_IV:'Журналдар',tab_V:'Оқулықтар',catLead:'Кітапты атауы немесе авторы бойынша тап',filtersBtn:'Сүзгілер',filterLevel:'Саты',
  pathTitleShort:'Оқу жолы',pathQuickHint:'Жасыңа сай кітаптар',pathTitle:'Оқу жолы',pathLead:'Төрт аялдама — алғашқы ертегілерден ересектерге арналған кітаптарға дейін. Өзіңдікін таңда.',pathStop:'Аялдама',pathCount:(a,b)=>`${a} қорда · ${b} онлайн`,pathStatFund:'қорда',pathStatOnline:'онлайн кітап пен ресурс',pathStatLevels:'оқу сатысы',pathHint:'Кітаптарын ашу үшін аялдаманы таңда',pathNote:n=>`Сатылар кітап мазмұнына қарай шамамен берілген. ${n} материалдың сатысы әлі жоқ — кітапханашы оларды catalog-meta.js файлына қоса алады.`,
  lvl_junior:'Бастауыш сыныптарға',lvl_middle:'Орта буынға',lvl_senior:'Жоғары сыныптарға',lvl_adult:'Ересектерге',lvlHint_junior:'1–4 сынып',lvlHint_middle:'5–8 сынып',lvlHint_senior:'9–11 сынып',lvlHint_adult:'Мұғалімдер мен ата-аналар',
  lvlLead_junior:'Ертегілер, мейірімді әңгімелер және алғашқы өз бетімен оқитын кітаптар.',lvlLead_middle:'Шытырман оқиға, достық, мектеп және есею.',lvlLead_senior:'Классика, тарих және ойландыратын кітаптар.',lvlLead_adult:'Танымдық, анықтамалық және мұғалімдер мен ата-аналарға арналған кітаптар.',
  mkTitle:'Мектеп кітапханасы',mkSub:'Кітаптар мен ашылулар әлемі',mkCatFiction:'Көркем',mkCatEdu:'Оқу',mkCatSci:'Ғылыми',mkCatHist:'Тарих',mkRec:'Оқуға ұсынамыз',versionsTitle:'Файл нұсқалары',versionN:'Нұсқа',introHint:'Кітапхананы ашу үшін кітапты бас',introWelcome:'Қош келдің',introSkip:'Өткізу',stWish:'Кітапханашыдан сұра',wishTitle:'Сайт каталогында әзірге жоқ',wishHint:'Бұл кітаптың бар-жоғын кітапханашыдан сұра.',
  skip:'Мазмұнға өту',brandSub:'Мектеп кітапханасы',navHome:'Басты бет',navCatalog:'Каталог',navCollections:'Топтамалар',navMarathon:'Марафон',navNews:'Жаңалықтар',navAbout:'Кітапхана туралы',search:'Іздеу',menu:'Мәзір',
  heroEyebrow:'Сәлем, оқырман!',heroTitle:'Келесі <em>хикаяң</em> осы жерден басталады',heroLead:'Кітап ізде, онлайн оқы және оқу марафонына қатыс.',heroSearchPh:'Кітап табу',findBook:'Кітап табу',
  statFund:'кітап мектеп қорында',statOnline:'онлайн кітап пен ресурс',statSections:'каталог бөлімі',
  quickCatalog:'Каталог',quickCatalogHint:'I–V бөлімдер, іздеу және сүзгі',quickCollections:'Топтамалар',quickCollectionsHint:'Тақырып, жас, көңіл күй бойынша',quickMarathon:'Оқу марафоны',quickMarathonHint:'Күн сайын 8 минут',quickPicker:'Не оқысам екен?',quickPickerHint:'Жанр мен көңіл күйге қарай таңдау',
  bodLabel:'Күн кітабы',pickMore:'Кітапханашы тағы ұсынады',moreAbout:'Кітап парақшасы',
  trendingTitle:'Қазір оқып жүр',trendingLead:'Мектепте жиі айтылатын кітаптар.',newTitle:'Жаңа түсімдер',newLead:'Мектеп қорына соңғы қосылған кітаптар.',seeAll:'Барлығын көру',
  collectionsTitle:'Топтамалар',collectionsLead:'Тақырып, жанр, жас және көңіл күй бойынша кітаптар.',allCollections:'Барлық топтама',
  kind_theme:'Тақырып бойынша',kind_genre:'Жанр бойынша',kind_age:'Жас бойынша',kind_mood:'Көңіл күй бойынша',
  collEmpty:'Бұл топтамада әзірге кітап жоқ. Каталогты қарап шық — қосылғанның бәрі сонда.',collCount:(a,b)=>`${a} мектеп қорында · ${b} онлайн`,
  programTitle:'Мектеп бағдарламасы бойынша',programLead:'Сыныбыңды таңда.',grade57:'5–7 сынып',grade89:'8–9 сынып',grade1011:'10–11 сынып',programNote:'Тізім шамамен берілген — әдебиет мұғалімінен нақтыла.',
  genresTitle:'Өз бөліміңді тап',genresLead:'Кітапхананың бес бөлімі — ертегіден оқулыққа дейін.',
  pickerTitle:'Не оқысам екен?',pickerLead:'Кімге және не қалайтыныңды бас — кітап бірден шығады.',pickerFor:'Кітап кімге?',pickerWant:'Не қалайсың?',pkAnyone:'Барлығына',moodAll:'Кез келгені',pickerMore:'Тағы нұсқалар',pickerMood:'Көңіл күй',pickerTime:'Уақыт',pickerGo:'Таңдау',pickerAnother:'Басқа нұсқа',pickerNote:'Оқу уақыты PDF беттерінің саны белгілі жерде ғана есептеледі.',pickerMatches:n=>`Сәйкес келеді: ${n}`,pickerNone:'Бұл параметрлерге кітап табылмады. Жанрды, көңіл күйді не уақытты өзгерт немесе каталогты аш.',pickerReset:'Параметрлерді өзгерту',pickerStart:'Параметрлерді таңдап, «Таңдау» батырмасын бас.',
  moodAny:'Кез келген',moodWonder:'Таңғалғым келеді',moodAdventure:'Саяхатқа шыққым келеді',moodLearn:'Жаңа нәрсе білгім келеді',moodCozy:'Жайлы кітап',
  timeAny:'Кез келген',timeShort:'Қысқа — бір кешке',timeMedium:'Орташа — бір аптаға',timeLong:'Үлкен — бір айға',pagesN:n=>`${n} бет`,
  newsTitle:'Жаңалықтар мен іс-шаралар',newsLead:'Кітапхана хабарландырулары, мектеп жаңалықтары, кездесулер мен байқаулар.',newsAll:'Барлығы',news_library:'Кітапхана',news_school:'Мектеп',news_meeting:'Кездесулер',news_contest:'Байқаулар',newsEmpty:'Бұл санатта әзірге жазба жоқ.',readMore:'Толығырақ',sample:'Үлгі',
  marathonTitle:'«Күн сайын 8 минут оқу» марафоны',marathonLead:'Таймерді қосып, оқы. Таңдалған уақыт толық біткенде ғана күн есептеледі.',
  timerMinutesLabel:'Неше минут',timerBook:'Кітап (міндетті емес)',timerNoBook:'Кітап таңдамай',timerStart:'Бастау',timerPause:'Үзіліс',timerResume:'Жалғастыру',timerReset:'Қайта бастау',
  timerInvalid:'1 мен 180 минут аралығын таңда.',timerDone:'Дайын! Бүгінгі күн есептелді — жарайсың.',timerDoneAgain:'Сессия аяқталды. Бүгінгі күн бұрын есептелген.',timerRestored:t=>`Бет жаңартылғаннан кейін таймер тоқтады. ${t} қалды — «Жалғастыру» батырмасын бас.`,timerPausedInfo:'Үзілісте — уақыт есептелмейді.',
  msTodayDone:'Бүгінгі мақсат орындалды',msTodayTodo:'Бүгінгі мақсат әлі орындалған жоқ',msDays:'күн орындалды',msStreak:'күн қатарынан',msMinutes:'минут бүгін',timerNote:'Нәтиже тек осы құрылғыда сақталады. Есім мен басқа жеке деректер жиналмайды.',weekdaysShort:['Дс','Сс','Ср','Бс','Жм','Сн','Жк'],
  aboutTitle:'Кітапхана туралы',aboutLead:'Кітапхана —',hoursTitle:'Жұмыс уақыты',rulesTitle:'Ережелер',contactsTitle:'Байланыс',librarianTitle:'Кітапханашы',toFill:'Мектеп толтырады',
  hoursEmpty:'Жұмыс уақыты нақтылануда — оны кітапханашы қосады.',rulesEmpty:'Кітап беру ережелері мектеппен келісілгеннен кейін жарияланады.',contactsEmpty:'Кітапхана байланысы мектеп растағаннан кейін осында болады.',librarianEmpty:'Кітапханашы туралы ақпаратты мектеп қосады.',
  room:'Орны',phone:'Телефон',email:'Эл. пошта',openNow:'Қазір ашық',closedNow:'Қазір жабық',until:t=>`${t} дейін`,dayOff:'Демалыс',today:'бүгін',
  days:['Дүйсенбі','Сейсенбі','Сәрсенбі','Бейсенбі','Жұма','Сенбі','Жексенбі'],
  faqTitle:'Жиі қойылатын сұрақтар',faq1:'Керек кітапты қалай табамын?',faq1a:'Басты беттегі іздеуге кітап атауын не авторын жаз немесе каталогты аш. Сүзгілер бөлім, жанр және тілді таңдауға көмектеседі.',faq2:'Кітапты үйге қалай аламын?',faq2a:'Кітапта «Мектеп кітапханасында бар» белгісі болса, кітапханашыға бар — ол қалай алуға болатынын айтады.',faq3:'Кітапты немесе идеяны қалай ұсынамын?',faq3a:'Басты беттің төменгі жағындағы пішінді толтыр. Бета-нұсқада ол ештеңе жібермейді.',faq4:'Кітапты онлайн оқуға бола ма?',faq4a:'Иә, егер кітапта «Онлайн оқу» батырмасы болса. «Тек онлайн» материалдары дереккөз сайтында ашылады.',
  ideaTitle:'Кітап немесе идея ұсын',ideaLead:'Кітапханаға не жетіспейді? Жаз — кітапханашы ұсынысыңды оқиды.',ideaLabel:'Тақырып',ideaText:'Хабарлама',ideaBook:'Кітап ұсыну',ideaEvent:'Іс-шара ұсыну',ideaFeature:'Функция ұсыну',ideaOther:'Басқа',ideaPlaceholder:'Пайдалы болар еді деген ойыңды жаз. Есім мен байланыс керек емес.',sendIdea:'Идеяны жіберу',formToast:'Рақмет! Ұсыныс кітапханашыға жіберілді.',formFail:'Жіберілмеді. Интернетті тексеріп, қайталап көріңіз.',formWait:'Келесі ұсыныс алдында бір минут күтіңіз.',formEmpty:'Бірер сөз жазып көр.',
  backTop:'Жоғары',
  catTitle:'Кітап каталогы',catTotal:(a,b,c)=>`${a} кітап мектеп қорында · ${b} онлайн кітап · ${c} цифрлық ресурс`,catSearch:'Атауы немесе авторы',allSections:'Барлық бөлім',allSubs:'Барлығы',filterGenre:'Жанр',filterLang:'Тіл',filterAvail:'Қолжетімділік',filterGrade:'Сынып',any:'Кез келген',anyAvail:'Барлығы',availFund:'Мектеп қорында',availOnline:'Тек онлайн',reset:'Тазарту',
  found:n=>`Табылды: ${n} кітап`,nothing:'Ештеңе табылмады. Басқа атау не автор жазып көр, сүзгілерді тазарт немесе топтамаларды қара.',catNote:'«Онлайн · сайтта оқу» белгісі бар кітаптар осы жерде ашылады — мәтін Уикидереккөзден жүктеледі. «Тек онлайн» материалдары дереккөз сайтында ашылады.',
  g_fairy:'Ертегілер',g_prose:'Көркем проза',g_poetry:'Поэзия',g_historical:'Тарихи роман',g_nonfiction:'Танымдық және анықтамалық',g_dictionary:'Сөздіктер',g_encyclopedia:'Энциклопедиялар',g_periodical:'Мерзімді басылымдар',g_textbook:'Оқулықтар',
  langKk:'Қазақша',langRu:'Орысша',langEn:'Ағылшынша',
  acctSignIn:'Кіру',acctProfile:'Профиль',acctLogin:'Кіру',acctSignup:'Тіркелу',acctLater:'Қазір емес',acctPrivacy:'Біз тек пайдаланушы атын, поштаны және оқу барысыңызды сақтаймыз. Құпиясөз шифрланып сақталады, кітапханаға көрінбейді.',acctInfoTitle:'Кіру жақында қосылады',acctInfo:'Кіру мен синхрондау мектеп серверді қосқанда жұмыс істейді. Әзірге таңдаулылар мен оқу барысы осы құрылғыда сақталады.',acctLoginTitle:'Кітапханаға кіру',acctSignupTitle:'Аккаунт ашу',acctEmail:'Электрондық пошта',acctPassword:'Құпиясөз',acctUsername:'Пайдаланушы аты',acctUsernameHint:'3–20 таңба: әріп, сан, «_» немесе «.»',acctPasswordHint:'Құпиясөз — кемінде 8 таңба',acctConsent:'Маған 14 жас толды немесе ата-анам тіркелуге рұқсат берді',acctForgot:'Құпиясөзді ұмыттыңыз ба?',acctForgotTitle:'Құпиясөзді қалпына келтіру',acctSendLink:'Сілтеме жіберу',acctNewPassTitle:'Жаңа құпиясөз',acctNewPass:'Жаңа құпиясөз',acctSave:'Сақтау',acctNotReady:'Кіру әлі қосылмаған.',acctWait:'Күте тұрыңыз…',acctWelcome:'Дайын! Сіз кірдіңіз.',acctBadUsername:'Пайдаланушы аты: 3–20 таңба — әріп, сан, «_» немесе «.»',acctNeedConsent:'Келісім белгісін қойыңыз.',acctTaken:'Бұл ат бос емес — басқасын ойлап табыңыз.',acctCheckMail:'Поштаңызға хат жібердік. Сілтеме арқылы растап, кіріңіз.',acctLinkSent:'Құпиясөзді өзгерту сілтемесі поштаға жіберілді.',acctSaved:'Құпиясөз өзгертілді.',acctWrong:'Пошта немесе құпиясөз қате.',acctEmailUsed:'Бұл пошта тіркелген — кіріңіз.',acctConfirmFirst:'Алдымен хаттағы сілтеме арқылы поштаны растаңыз.',acctTooMany:'Тым көп әрекет. Сәл кейін қайталаңыз.',acctNetwork:'Сервермен байланыс жоқ. Интернетті тексеріп, қайталаңыз.',acctProfileOut:'Таңдаулылар мен әр кітаптағы орныңыз кез келген құрылғыда сақталуы үшін кіріңіз.',acctStatBooks:'оқып жүрген кітап',acctSynced:'Оқу барысы аккаунтта сақталады — кез келген құрылғыдан жалғастырыңыз.',acctSignOut:'Шығу',acctBye:'Аккаунттан шықтыңыз',acctDeleteNote:'Аккаунтты жою үшін кітапханашыға хабарласыңыз.',askFav:'Кітапты таңдаулыға қосу үшін кіріңіз немесе тіркеліңіз.',askRate:'Баға қою үшін кіріңіз немесе тіркеліңіз.',askMarathon:'Оқу марафонына қатысу үшін кіріңіз немесе тіркеліңіз.',askRead:'Сайт қай жерде тоқтағаныңызды есте сақтауы үшін кіріңіз — кез келген құрылғыдан жалғастырыңыз.',

  contTitle:'Оқуды жалғастыру',contLead:'Осы құрылғыда оқи бастаған кітаптарыңыз.',contPage:(a,b)=>`${b} беттің ${a}-беті`,contChapter:(a,b)=>`${b} тараудың ${a}-тарауы`,contStarted:'Жаңа бастадыңыз',contGo:'Жалғастыру',
  readHere:'Сайтта оқуға болады',readHereWs:'Мәтін Уикидереккөзден жүктеледі — тіркелусіз.',readHereSchool:'Бұл кітап мектеп қорында бар — оның файлы ашылады.',readHereEmbed:'Дереккөз сайты осы жерде, кітапхана ішінде ашылады.',readHereFile:'Файлдың көшірмесі сайтта сақталған — бірден ашылады.',readHereBtn:'Сайтта оқу',pdfText:'Мәтін',pdfPages:'Беттер',pdfNoText:'Бұл файлда танылған мәтін жоқ — тек бет суреттері',pdfFromStart:'↑ Басынан оқу',readRu:'Орысша оқу',readOrig:'Түпнұсқа (English)',wsToRu:'Орысша',wsToOrig:'Түпнұсқа',availRead:'Сайтта оқуға болады',stReadHere:'Онлайн · сайтта оқу',wsToc:'Мазмұны',wsPrev:'Алдыңғы тарау',wsNext:'Келесі тарау',wsBack:'Артқа',wsSource:'Мәтін: Уикидереккөз (қоғамдық игілік / CC BY-SA).',wsOpen:'Уикидереккөзден ашу',wsError:'Мәтін жүктелмеді. Интернетті тексеріп, қайта көр.',wsRetry:'Қайта көру',wsSmaller:'Мәтінді кішірейту',wsBigger:'Мәтінді үлкейту',wsLoading:'Мәтін жүктелуде…',wsChapters:n=>`Тараулар: ${n}`,
  stFund:'Кітапханада бар',stOnline:'Тек онлайн',stResource:'Онлайн ресурс',
  back:'Артқа',fmt:'Формат',langLabel:'Тілі',sectionLabel:'Бөлім',genreLabel:'Жанр',gradeLabel:'Сынып (шамамен)',pagesLabel:'Беттер',sourceLabel:'Дереккөз',availTitle:'Қолжетімділік',
  inLibrary:'Мектеп кітапханасында бар',inLibraryHint:'Қалай алуға болатынын кітапханашыдан сұра.',eVersion:'Электрондық нұсқа',eVersionHint:'Сайтта оқуға болады.',notInLibrary:'Мектеп қорында жоқ',notInLibraryHint:'Кітапханашыдан сатып алуды қарастыруды сұрауға болады.',onlineAt:'Тек онлайн',
  readOnline:'Онлайн оқу',openSource:'Дереккөзден ашу',copyLink:'Сілтемені көшіру',copied:'Сілтеме көшірілді',related:'Осы бөлімнен тағы',authorCheck:'авторын нақтылау керек',noAbout:'Сипаттама әзірге қосылмаған.',
  favAdd:'Таңдаулыға',favOn:'Таңдаулыда',favAdded:'Таңдаулыға қосылды',favRemoved:'Таңдаулыдан алынды',favTitle:'Таңдаулы',favLead:'Сен белгілеген кітаптар. Тізім тек осы құрылғыда сақталады.',favEmpty:'Әзірге бос. Кез келген кітапты ашып, «Таңдаулыға» батырмасын бас.',favRemove:'Алып тастау',
  rateTitle:'Сенің бағаң',rateNote:'Баға тек осы құрылғыда сақталады және ешкімге жіберілмейді. Ортақ пікірлер мектеп модерациясы бар серверді қосқанда пайда болады.',rateClear:'Бағаны тазарту',rateSaved:n=>`${n}/5 баға осы құрылғыда сақталды`,
  searchPlaceholder:'Атауы немесе авторы',searchAll:n=>`Каталогтағы барлық нәтиже · ${n}`,searchEmpty:'Ештеңе табылмады. Басқаша жазып көр.',searchTry:'Байқап көр',searchHint:'↑↓ — таңдау · Enter — ашу · Esc — жабу',
  readerLoading:'Кітап жүктелуде…',readerNote:'Сайтта жүктеп алу қарастырылмаған, бірақ браузер ашылған құжатты сақтауға рұқсат беруі мүмкін.',readerMobile:'Кейбір телефондарда PDF бет ішінде көрсетілмейді. Онда кітапты компьютерден аш немесе кітапханадан қағаз нұсқасын сұра.',readerFailTitle:'Кітап ашылмады',readerFail:'Файл жүктелмеді. Кейінірек көр немесе кітап парақшасына орал.',readerNoTextTitle:'Онлайн нұсқасы әзірге жоқ',readerNoText:'Бұл кітаптың электрондық мәтіні сайтқа әлі қосылмаған. Оны кітапханадан сұрауға болады.',modeTitle:'Безендіру',modeChoose:'Сайт нұсқасын таңдаңыз',modeKids:'Балаларға арналған',modeKidsSub:'Жарқын тұсқағаздар мен көңілді безендіру',modeAdult:'Ересектерге арналған',modeAdultSub:'Қатаң әрі сабырлы, тұсқағазсыз',modeAdultNote:'Ересектер нұсқасында тұсқағаз жоқ: сабырлы фон және қатаң безендіру.',wallTitle:'Тұсқағаз',wallSub:'Сайтқа фон таңдаңыз — ол осы құрылғыда сақталады.',wallNone:'Тұсқағазсыз',vidEyebrow:'Бейне',vidTitle:'Кітапхана кадрда',vidPlay:'Бейнені көру',vid1Title:'Балалар кітапханасы — оқырман тәрбиесінің орталығы',vid1Sub:'Кітапхана таныстырылымы',vid2Title:'Кітапхана күнделігі мен шаралары',vid2Sub:'Кітапханадан бейне',navClasses:'Сыныпқа тізімдер',navClassesShort:'Тізімдер',quickClassesHint:'Мұғалімдерден кітаптар',bmWatch:'Көру',bpMore:'Толығырақ',bpOpen:'Ашу',bpHere:'Осында ашу',bpDoc:'Құжатты ашу (PDF)',bpEmpty:'Мұнда жақында жаңалықтар шығады.',bpAdd:'Жазба қосу',bpEditSec:'Бөлімді өзгерту',bpEdit:'Өзгерту',bmOpenIg:'Instagram-да ашу',cleaningNote:'Әр айдың соңғы күні — тазалық күні, кітапхана жабық.',cleaningToday:'Бүгін тазалық күні',pkTitle:'Білімге<br>бастар жол',pkLead:'Кемел Ақышев атындағы №69 мектеп-гимназияның кітапханасы: қордағы кітаптар, онлайн оқу, буккроссинг және әдеби кездесулер.',pkPhotoAria:'Мектеп кітапханасы: жазуы бар қабырға, кітап сөресі және қазақ оюлы пуфтар',pkC1:'Мектеп<br>қорындағы<br>кітап',pkT1:'КІТАПХАНАДА БАР',pkC2:'Онлайн<br>кітаптар',pkT2:'САЙТТА ОҚЫ',pkC3:'Цифрлық<br>ресурстар',pkT3:'ОҚИМЫЗ, ӨСЕМІЗ',pkC4:'Каталогтағы<br>кітаптар',pkT4:'ӨЗ КІТАБЫҢДЫ ТАП',pkC5:'Кітапхана<br>бөлімі',pkT5:'ЕРТЕГІДЕН ОҚУЛЫҚҚА ДЕЙІН',toCard:'Кітап парақшасына оралу',close:'Жабу',notFound:'Кітап табылмады',notFoundText:'Сілтеме ескірген болуы мүмкін. Кітапты каталогтан ізде.',
  units:()=> 'кітап'
},
en:{
  allBooks:'All books',tab_I:'Fairy tales',tab_II:'Fiction',tab_III:'Reference',tab_IV:'Magazines',tab_V:'Textbooks',catLead:'Find a book by title or author',filtersBtn:'Filters',filterLevel:'Level',
  pathTitleShort:'Reading path',pathQuickHint:'Books for your age',pathTitle:'Reading path',pathLead:'Four stops — from first fairy tales to books for adults. Pick yours.',pathStop:'Stop',pathCount:(a,b)=>`${a} in library · ${b} online`,pathStatFund:'in the library',pathStatOnline:'online books & resources',pathStatLevels:'reading levels',pathHint:'Choose a stop to open its books',pathNote:n=>`Levels are approximate, based on each book’s content. ${n} items have no level yet — the librarian can add them in catalog-meta.js.`,
  lvl_junior:'Primary grades',lvl_middle:'Middle school',lvl_senior:'High school',lvl_adult:'Adults',lvlHint_junior:'Grades 1–4',lvlHint_middle:'Grades 5–8',lvlHint_senior:'Grades 9–11',lvlHint_adult:'Teachers and parents',
  lvlLead_junior:'Fairy tales, kind stories and first books to read on your own.',lvlLead_middle:'Adventure, friendship, school and growing up.',lvlLead_senior:'Classics, history and books worth thinking about.',lvlLead_adult:'Non-fiction, reference and books for teachers and parents.',
  mkTitle:'School library',mkSub:'A world of books and discoveries',mkCatFiction:'Fiction',mkCatEdu:'Textbooks',mkCatSci:'Science',mkCatHist:'History',mkRec:'We recommend',versionsTitle:'File versions',versionN:'Version',introHint:'Tap the book to open the library',introWelcome:'Welcome',introSkip:'Skip',stWish:'Ask the librarian',wishTitle:'Not in the site catalog yet',wishHint:'Ask the librarian whether this book is available.',
  skip:'Skip to content',brandSub:'School library',navHome:'Home',navCatalog:'Catalog',navCollections:'Collections',navMarathon:'Marathon',navNews:'News',navAbout:'About',search:'Search',menu:'Menu',
  heroEyebrow:'Hello, reader!',heroTitle:'Your next <em>story</em> starts here',heroLead:'Find books, read online and join the reading marathon.',heroSearchPh:'Find a book',findBook:'Find a book',
  statFund:'books in the school collection',statOnline:'online books & resources',statSections:'catalog sections',
  quickCatalog:'Catalog',quickCatalogHint:'Sections I–V, search and filters',quickCollections:'Collections',quickCollectionsHint:'By theme, age and mood',quickMarathon:'Reading marathon',quickMarathonHint:'8 minutes every day',quickPicker:'What to read?',quickPickerHint:'Pick by genre and mood',
  bodLabel:'Book of the day',pickMore:'More from the librarian',moreAbout:'Book page',
  trendingTitle:'Reading now',trendingLead:'Books everyone at school is talking about.',newTitle:'New arrivals',newLead:'The latest additions to the school collection.',seeAll:'See all',
  collectionsTitle:'Collections',collectionsLead:'Books by theme, genre, age and mood.',allCollections:'All collections',
  kind_theme:'By theme',kind_genre:'By genre',kind_age:'By age',kind_mood:'By mood',
  collEmpty:'There are no books in this collection yet. Browse the catalog — everything added so far is there.',collCount:(a,b)=>`${a} in the school collection · ${b} online`,
  programTitle:'Books for school',programLead:'Choose your grade.',grade57:'Grades 5–7',grade89:'Grades 8–9',grade1011:'Grades 10–11',programNote:'An approximate list — check with your literature teacher.',
  genresTitle:'Find your section',genresLead:'Five library sections, from fairy tales to textbooks.',
  pickerTitle:'What to read?',pickerLead:'Tap who it is for and what you feel like — a book appears right away.',pickerFor:'Who is it for?',pickerWant:'What do you feel like?',pkAnyone:'Everyone',moodAll:'Anything',pickerMore:'More options',pickerMood:'Mood',pickerTime:'Time',pickerGo:'Pick a book',pickerAnother:'Another option',pickerNote:'Reading time is estimated from the PDF page count where it is known.',pickerMatches:n=>`Matches: ${n}`,pickerNone:'No book matches these options. Try another genre, mood or time — or open the catalog.',pickerReset:'Change options',pickerStart:'Choose options and press “Pick a book”.',
  moodAny:'Any',moodWonder:'Surprise me',moodAdventure:'Adventure',moodLearn:'Learn something',moodCozy:'Something cozy',
  timeAny:'Any',timeShort:'Short — one evening',timeMedium:'Medium — one week',timeLong:'Long — one month',pagesN:n=>`${n} pages`,
  newsTitle:'News & events',newsLead:'Library announcements, school news, meetups and contests.',newsAll:'All',news_library:'Library',news_school:'School',news_meeting:'Meetups',news_contest:'Contests',newsEmpty:'No posts in this category yet.',readMore:'Read more',sample:'Sample',
  marathonTitle:'“8 minutes of reading every day” marathon',marathonLead:'Start the timer and read. A day counts only when the chosen time fully runs out.',
  timerMinutesLabel:'Minutes',timerBook:'Book (optional)',timerNoBook:'No book selected',timerStart:'Start',timerPause:'Pause',timerResume:'Resume',timerReset:'Reset',
  timerInvalid:'Choose between 1 and 180 minutes.',timerDone:'Done! Today is counted — keep it up.',timerDoneAgain:'Session finished. Today was already counted.',timerRestored:t=>`The timer stopped when the page reloaded. ${t} left — press “Resume”.`,timerPausedInfo:'Paused — time is not counted.',
  msTodayDone:'Today’s goal is done',msTodayTodo:'Today’s goal is not done yet',msDays:'days completed',msStreak:'day streak',msMinutes:'minutes today',timerNote:'Progress is stored only on this device. We don’t collect names or other personal data.',weekdaysShort:['Mo','Tu','We','Th','Fr','Sa','Su'],
  aboutTitle:'About the library',aboutLead:'The library of',hoursTitle:'Opening hours',rulesTitle:'Rules',contactsTitle:'Contacts',librarianTitle:'Librarian',toFill:'To be filled in by the school',
  hoursEmpty:'Opening hours are being confirmed — the librarian will add them.',rulesEmpty:'Borrowing rules will be published once agreed with the school.',contactsEmpty:'Library contacts will appear here once the school confirms them.',librarianEmpty:'Information about the librarian will be added by the school.',
  room:'Location',phone:'Phone',email:'Email',openNow:'Open now',closedNow:'Closed now',until:t=>`until ${t}`,dayOff:'Closed',today:'today',
  days:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
  faqTitle:'Frequently asked questions',faq1:'How do I find a book?',faq1a:'Type a title or author in the search on the home page or open the catalog. Filters help you pick a section, genre and language.',faq2:'How can I borrow a book?',faq2a:'If the book says “In the school library”, ask the librarian how to borrow it.',faq3:'How do I suggest a book or idea?',faq3a:'Use the form at the bottom of the home page. This beta form doesn’t send anything yet.',faq4:'Can I read books online?',faq4a:'Yes, when the book has a “Read online” button. “Online only” items open on the source website.',
  ideaTitle:'Suggest a book or idea',ideaLead:'What is your library missing? Write to us — the librarian will read it.',ideaLabel:'Topic',ideaText:'Message',ideaBook:'Suggest a book',ideaEvent:'Suggest an event',ideaFeature:'Suggest a feature',ideaOther:'Other',ideaPlaceholder:'A few words about what would be useful. No name or contacts needed.',sendIdea:'Send idea',formToast:'Thanks! Your suggestion was sent to the librarian.',formFail:'Could not send it. Check the connection and try again.',formWait:'Please wait a minute before sending another one.',formEmpty:'Write at least a few words.',
  backTop:'Back to top',
  catTitle:'Book catalog',catTotal:(a,b,c)=>`${a} books in the school collection · ${b} online books · ${c} digital resources`,catSearch:'Title or author',allSections:'All sections',allSubs:'All',filterGenre:'Genre',filterLang:'Language',filterAvail:'Availability',filterGrade:'Grade',any:'Any',anyAvail:'All',availFund:'In the school library',availOnline:'Online only',reset:'Reset',
  found:n=>`Found: ${n} ${n===1?'book':'books'}`,nothing:'Nothing found. Try another title or author, reset the filters or browse the collections.',catNote:'Books marked “Online · read here” open right on this site — the text loads from Wikisource. “Online only” items open on the source website.',
  g_fairy:'Fairy tales',g_prose:'Fiction',g_poetry:'Poetry',g_historical:'Historical novel',g_nonfiction:'Non-fiction & reference',g_dictionary:'Dictionaries',g_encyclopedia:'Encyclopedias',g_periodical:'Periodicals',g_textbook:'Textbooks',
  langKk:'Kazakh',langRu:'Russian',langEn:'English',
  acctSignIn:'Sign in',acctProfile:'Profile',acctLogin:'Sign in',acctSignup:'Sign up',acctLater:'Not now',acctPrivacy:'We store only your username, email and reading progress. Your password is stored encrypted and is not visible to the library.',acctInfoTitle:'Accounts are coming soon',acctInfo:'Sign-in and sync will work once the school connects the server. For now favourites and reading progress are saved on this device.',acctLoginTitle:'Sign in to the library',acctSignupTitle:'Create an account',acctEmail:'Email',acctPassword:'Password',acctUsername:'Username',acctUsernameHint:'3–20 characters: letters, digits, “_” or “.”',acctPasswordHint:'Password — at least 8 characters',acctConsent:'I am 14 or older, or my parents allowed me to sign up',acctForgot:'Forgot your password?',acctForgotTitle:'Reset password',acctSendLink:'Send link',acctNewPassTitle:'New password',acctNewPass:'New password',acctSave:'Save',acctNotReady:'Sign-in is not connected yet.',acctWait:'Please wait…',acctWelcome:'Done! You are signed in.',acctBadUsername:'Username: 3–20 characters — letters, digits, “_” or “.”',acctNeedConsent:'Please tick the consent box.',acctTaken:'This username is taken — try another one.',acctCheckMail:'We sent you an email. Confirm your address with the link, then sign in.',acctLinkSent:'A password reset link has been sent to your email.',acctSaved:'Password changed.',acctWrong:'Wrong email or password.',acctEmailUsed:'This email is already registered — please sign in.',acctConfirmFirst:'Please confirm your email with the link first.',acctTooMany:'Too many attempts. Try again a bit later.',acctNetwork:'No connection to the server. Check the internet and try again.',acctProfileOut:'Sign in so your favourites and place in every book are saved on any device.',acctStatBooks:'books in progress',acctSynced:'Your progress is saved to your account — continue on any device.',acctSignOut:'Sign out',acctBye:'You have signed out',acctDeleteNote:'To delete your account, contact the librarian.',askFav:'To add books to favourites, sign in or sign up.',askRate:'To rate books, sign in or sign up.',askMarathon:'To join the reading marathon, sign in or sign up.',askRead:'Sign in so the site remembers where you stopped — and continue on any device.',

  contTitle:'Continue reading',contLead:'Books you started on this device.',contPage:(a,b)=>`Page ${a} of ${b}`,contChapter:(a,b)=>`Chapter ${a} of ${b}`,contStarted:'Just started',contGo:'Continue',
  readHere:'Readable on this site',readHereWs:'The text loads from Wikisource — no sign-up.',readHereSchool:'This book is in the school collection — its file will open.',readHereEmbed:'The source website opens right here, inside the library.',readHereFile:'A copy of the file is stored on the site — it opens right away.',readHereBtn:'Read on the site',pdfText:'Text',pdfPages:'Pages',pdfNoText:'This file has no recognised text — page images only',pdfFromStart:'↑ Read from the start',readRu:'Read in Russian',readOrig:'Original (English)',wsToRu:'In Russian',wsToOrig:'Original',availRead:'Readable on the site',stReadHere:'Online · read here',wsToc:'Contents',wsPrev:'Previous chapter',wsNext:'Next chapter',wsBack:'Back',wsSource:'Text: Wikisource (public domain / CC BY-SA).',wsOpen:'Open on Wikisource',wsError:'The text could not be loaded. Check your internet connection and try again.',wsRetry:'Try again',wsSmaller:'Smaller text',wsBigger:'Larger text',wsLoading:'Loading the text…',wsChapters:n=>`Chapters: ${n}`,
  stFund:'In the library',stOnline:'Online only',stResource:'Online resource',
  back:'Back',fmt:'Format',langLabel:'Language',sectionLabel:'Section',genreLabel:'Genre',gradeLabel:'Grade (approx.)',pagesLabel:'Pages',sourceLabel:'Source',availTitle:'Availability',
  inLibrary:'In the school library',inLibraryHint:'Ask the librarian how to borrow it.',eVersion:'Digital copy',eVersionHint:'You can read it on the site.',notInLibrary:'Not in the school collection',notInLibraryHint:'You can ask the librarian to consider buying it.',onlineAt:'Online only',
  readOnline:'Read online',openSource:'Open source',copyLink:'Copy link',copied:'Link copied',related:'More from this section',authorCheck:'verify author',noAbout:'No description yet.',
  favAdd:'Add to favourites',favOn:'In favourites',favAdded:'Added to favourites',favRemoved:'Removed from favourites',favTitle:'Favourites',favLead:'Books you saved. The list is stored only on this device.',favEmpty:'Nothing here yet. Open any book and press “Add to favourites”.',favRemove:'Remove',
  rateTitle:'Your rating',rateNote:'Your rating is saved only on this device and is not sent anywhere. Shared reviews will appear once the school connects a moderated server.',rateClear:'Clear rating',rateSaved:n=>`Rating ${n}/5 saved on this device`,
  searchPlaceholder:'Title or author',searchAll:n=>`All results in the catalog · ${n}`,searchEmpty:'Nothing found. Try spelling it differently.',searchTry:'Try',searchHint:'↑↓ to select · Enter to open · Esc to close',
  readerLoading:'Loading the book…',readerNote:'The site has no download button, but your browser may still let you save the open document.',readerMobile:'Some phones can’t show PDFs inside a page. If so, open the book on a computer or ask for the paper copy in the library.',readerFailTitle:'The book couldn’t be opened',readerFail:'The file didn’t load. Try again later or go back to the book page.',readerNoTextTitle:'No online version yet',readerNoText:'The digital text of this book hasn’t been added to the site yet. You can ask for it in the library.',modeTitle:'Appearance',modeChoose:'Choose the site version',modeKids:'Kids version',modeKidsSub:'Bright wallpapers and a playful look',modeAdult:'Adult version',modeAdultSub:'Calm and strict, no wallpapers',modeAdultNote:'The adult version has no wallpapers: a calm background and a strict look.',wallTitle:'Wallpaper',wallSub:'Pick a background for the site — it is saved on this device.',wallNone:'No wallpaper',vidEyebrow:'Video',vidTitle:'The library on camera',vidPlay:'Play video',vid1Title:'The children’s library — where readers grow',vid1Sub:'Library presentation',vid2Title:'Everyday life and events in the library',vid2Sub:'Video from the library',navClasses:'Class lists',navClassesShort:'Lists',quickClassesHint:'Books from teachers',bmWatch:'Watch',bpMore:'Read more',bpOpen:'Open',bpHere:'Open here',bpDoc:'Open the document (PDF)',bpEmpty:'News will appear here soon.',bpAdd:'Add a post',bpEditSec:'Edit section',bpEdit:'Edit',bmOpenIg:'Open in Instagram',cleaningNote:'The last day of each month is a cleaning day: the library is closed.',cleaningToday:'Today is a cleaning day',pkTitle:'The path<br>to knowledge',pkLead:'The library of Kemel Akishev School-Gymnasium No. 69: the book collection, online reading, book-crossing and literary meetings.',pkPhotoAria:'The school library: a wall with a motto, a bookcase and poufs with Kazakh ornaments',pkC1:'Books<br>in the school<br>collection',pkT1:'IN THE LIBRARY',pkC2:'Online<br>books',pkT2:'READ ON THE SITE',pkC3:'Digital<br>resources',pkT3:'LEARN AND GROW',pkC4:'Books<br>in the catalog',pkT4:'FIND YOUR BOOK',pkC5:'Library<br>sections',pkT5:'FROM FAIRY TALES TO TEXTBOOKS',toCard:'Back to the book page',close:'Close',notFound:'Book not found',notFoundText:'The link may be outdated. Find the book in the catalog.',
  units:n=>n===1?'book':'books'
}};
function plural(n,f){const a=Math.abs(n)%100,b=a%10;if(a>10&&a<20)return f[2];if(b>1&&b<5)return f[1];if(b===1)return f[0];return f[2];}

const GROUPS = {
  I:{ru:'Мир сказок',kk:'Ертегілер әлемі',en:'Fairy tales',subs:[['I-kz','Казахские сказки','Қазақ ертегілері','Kazakh fairy tales'],['I-ru','Русские сказки','Орыс ертегілері','Russian fairy tales'],['I-world','Зарубежные сказки','Шетел ертегілері','World fairy tales']]},
  II:{ru:'Художественная литература',kk:'Көркем әдебиет',en:'Fiction',subs:[['II-kazakh','Казахская литература','Қазақ әдебиеті','Kazakh fiction'],['II-russian','Русская литература','Орыс әдебиеті','Russian literature'],['II-foreign','Зарубежная литература','Шетел әдебиеті','World literature']]},
  III:{ru:'Справочные издания',kk:'Анықтамалық басылымдар',en:'Reference',subs:[['III-dictionary','Словари','Сөздіктер','Dictionaries'],['III-encyclopedia','Энциклопедии','Энциклопедиялар','Encyclopedias'],['III-reference','Справочники и нон-фикшн','Анықтамалар мен танымдық','Reference & non-fiction']]},
  IV:{ru:'Периодика',kk:'Мерзімді басылымдар',en:'Periodicals',subs:[['IV-magazine','Журналы','Журналдар','Magazines'],['IV-newspaper','Газеты','Газеттер','Newspapers']]},
  V:{ru:'Учебники',kk:'Оқулықтар',en:'Textbooks',subs:[['V-kazakh','Казахские классы','Қазақ сыныптары','Kazakh-medium classes'],['V-russian','Русские классы','Орыс сыныптары','Russian-medium classes']]}
};
const ROMANS = Object.keys(GROUPS);
const GENRES = ['fairy','prose','poetry','historical','nonfiction','dictionary','encyclopedia','periodical','textbook'];
const MOODS = ['wonder','adventure','learn','cozy'];
const MOOD_KEY = {wonder:'moodWonder',adventure:'moodAdventure',learn:'moodLearn',cozy:'moodCozy'};

/* ================================================================== helpers */
const META = window.CATALOG_META || {};
const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v;}catch{return d;}},
  set(k,v){try{localStorage.setItem(k,v);}catch{}},
  del(k){try{localStorage.removeItem(k);}catch{}},
  json(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d;}catch{return d;}},
  setJson(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch{}}
};
let lang = ['ru','kk','en'].includes(store.get('kitaphana-lang','ru')) ? store.get('kitaphana-lang','ru') : 'ru';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const t = k => (T[lang][k] ?? T.ru[k] ?? k);
const tf = (k,...a) => { const f=T[lang][k]??T.ru[k]; return typeof f==='function'?f(...a):f; };
const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (id,cls='i') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const L = obj => obj ? ((obj[lang]&&String(obj[lang]).trim())||(obj.ru&&String(obj.ru).trim())||(obj.kk&&String(obj.kk).trim())||(obj.en&&String(obj.en).trim())||'') : '';
const sectionName = r => GROUPS[r]?.[lang] || '';
function subName(key){for(const g of Object.values(GROUPS)){const s=g.subs.find(x=>x[0]===key);if(s)return s[lang==='ru'?1:lang==='kk'?2:3];}return '';}
const FOLD={'ә':'а','ғ':'г','қ':'к','ң':'н','ө':'о','ұ':'у','ү':'у','һ':'х','і':'и','ё':'е','э':'е','й':'и'};
const norm = s => String(s||'').normalize('NFC').toLocaleLowerCase('ru').replace(/[әғқңөұүһіёэй]/g,c=>FOLD[c]).replace(/[«»"“”‘’'.,:;!?()·–—-]/g,' ').replace(/\s+/g,' ').trim();
const todayKey = (d=new Date()) => d.toLocaleDateString('en-CA');
const localeTag = () => lang==='kk'?'kk-KZ':lang==='en'?'en-GB':'ru-RU';
/* Kazakh month names written out: some browsers print «2026 M12 18» for kk */
const KK_MONTHS=['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'];
function fmtDate(iso,opts={day:'numeric',month:'long'}){try{const d=new Date(String(iso).slice(0,10)+'T12:00:00');
  if(lang==='kk'&&opts.month){const m=KK_MONTHS[d.getMonth()];return (opts.year?d.getFullYear()+' жылғы ':'')+(opts.day?d.getDate()+' ':'')+m;}
  return new Intl.DateTimeFormat(localeTag(),opts).format(d);}catch{return iso;}}

/* ================================================================== catalog model */
const gradeOf = {};
Object.entries(META.grades||{}).forEach(([g,nums])=>nums.forEach(n=>{(gradeOf[n]=gradeOf[n]||[]).push(g);}));
const hdCover = p => p&&META.hdCovers&&p.startsWith('assets/covers/')?META.hdCovers+p.slice(14):p;
const LANG_OVERRIDE = {'006':['ru'],'034':['kk','ru']};
function detectLang(title){if(/[әғқңөұүһі]/i.test(title))return 'kk';if(/[а-яё]/i.test(title))return 'ru';return 'en';}
function langCode(v,title){v=String(v||'').toUpperCase();if(/[а-яё]/i.test(title)&&v==='EN')return detectLang(title);return v==='EN'?'en':v==='RU'?'ru':'kk';}
function genreFor(group,num){
  const o=META.genreOverride||{};
  if(num&&(o.poetry||[]).includes(num))return 'poetry';
  if(num&&(o.historical||[]).includes(num))return 'historical';
  const s=group.split('-')[0];
  if(s==='I')return 'fairy';if(s==='II')return 'prose';if(s==='IV')return 'periodical';if(s==='V')return 'textbook';
  if(group==='III-dictionary')return 'dictionary';if(group==='III-encyclopedia')return 'encyclopedia';return 'nonfiction';
}
const schoolItems = (window.SCHOOL_CATALOG||[]).map(b=>{
  const num=b.num||b.file.slice(0,3);
  return {id:'s'+num,num,kind:'school',title:b.title,author:b.author||'',authorCheck:!!b.authorNeedsCheck,group:b.group,section:b.group.split('-')[0],
    format:(b.format||'').replace('.','').toUpperCase(),openable:!!b.openable,file:b.readerFile||b.file,files:b.files||[b.file],
    cover:(META.coverOverride||{})[num]||((META.plainCovers||[]).includes(num)?null:hdCover(b.cover)),
    drive:b.drive||null,langs:LANG_OVERRIDE[num]||(b.lang?[b.lang]:['kk']),grades:gradeOf[num]||[],about:(META.about||{})[num],pages:(META.pages||{})[num]||null,genre:genreFor(b.group,num)};
});
const onlineItems = (window.ONLINE_CATALOG||[]).map((b,i)=>({
  id:'o'+String(i+1).padStart(3,'0'),kind:b.resource?'resource':'online',title:b.title,author:b.author||'',group:b.group,section:b.group.split('-')[0],
  cover:null,url:b.url,source:b.source||'',langs:[langCode(b.language,b.title)],format:b.resource?'WEB':'ONLINE',grades:[],genre:genreFor(b.group),pages:null
}));
/* reading levels for «Путь чтения» (catalog-meta.js → levels) */
const LEVELS=['junior','middle','senior','adult'];
(()=>{const map={};Object.entries(META.levels||{}).forEach(([lvl,list])=>list.forEach(k=>{map[k]=lvl;}));
  schoolItems.forEach(b=>{b.level=map[b.num]||null;});onlineItems.forEach(b=>{b.level=map[b.title]||null;});})();
/* online books readable on the site: a twin file in the school collection, or the text on Wikisource */
onlineItems.forEach(b=>{const lf=(META.onlineFiles||{})[b.title];if(lf){b.localFile=lf;b.file=lf;b.files=[lf];b.openable=true;b.format='PDF';}const twin=(META.onlineToSchool||{})[b.title];const ws=(META.onlineRead||{})[b.title];if(twin)b.schoolTwin=twin;else if(ws)b.ws={wiki:ws[0],page:ws[1]};else if(/^https:\/\/oqu\.com\.kz/.test(b.url||''))b.embed=true;{const ru=(META.onlineReadRu||{})[b.title];if(ru){b.wsRu={wiki:'ru',page:ru};if(!b.langs.includes('ru'))b.langs.push('ru');}}b.readable=!!(b.localFile||b.schoolTwin||b.ws||b.wsRu||b.embed);});
schoolItems.forEach(b=>{b.readable=b.openable;});
const ALL = [...schoolItems,...onlineItems];
const byId = Object.fromEntries(ALL.map(b=>[b.id,b]));
const byNum = n => byId['s'+n];
ALL.forEach(b=>{b.hay=norm([b.title,b.author,b.source].join(' '));});
/* «Рекомендуем прочитать»: books from the mockup. Books missing from the catalog become "wish" items:
   they have a card page, but never appear in catalog results and are never shown as available. */
const RECOMMEND = (META.homeRecommend||[]).map(r=>{
  if(r.school){const b=byNum(r.school);return b?{item:b,title:r.title||b.title,author:r.author||b.author,cover:b.cover}:null;}
  if(r.online){const o=onlineItems.find(b=>b.title===r.online);if(!o)return null;if(r.cover)o.cover=r.cover;return {item:o,title:r.title||o.title,author:r.author||o.author,cover:r.cover};}
  if(r.wish){const w={id:r.wish,kind:'wish',title:r.title,author:r.author||'',cover:r.cover||null,group:'',section:'',langs:[],grades:[],genre:null,pages:null};byId[w.id]=w;return {item:w,title:w.title,author:w.author,cover:w.cover};}
  return null;
}).filter(Boolean);
function moodBooks(m){const out=[];for(const k of (META.moods||{})[m]||[]){const f=schoolItems.find(b=>norm(b.title).includes(norm(k)));if(f&&!out.includes(f))out.push(f);}return out;}
const moodsOf = {}; MOODS.forEach(m=>moodBooks(m).forEach(b=>{(moodsOf[b.id]=moodsOf[b.id]||[]).push(m);}));
const timeOf = b => !b.pages?null:b.pages<=60?'short':b.pages<=200?'medium':'long';
const schoolFirst = (a,b)=>(b.kind==='school')-(a.kind==='school');

/* typographic placeholder cover — always present under a scan */
const PALETTE=[['#d7e4f4','#1d2b5a'],['#f6e1b0','#4a3208'],['#d9ead3','#1f3a24'],['#f4d8cf','#5c2416'],['#e6ddf3','#33255a'],['#d5ecee','#153b42'],['#f2e8d3','#3b2c14'],['#e3ecd0','#2e4113'],['#f7dfe6','#5a1f35'],['#dfe6ee','#1f2c3d']];
function hash(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);}
function coverHTML(b,{eager=false,size=''}={}){
  const [bg,fg]=PALETTE[hash(b.title+b.author)%PALETTE.length];
  const gen=`<div class="cover-gen" style="--bg:${bg};--fg:${fg}"><span class="cg-author">${esc(b.author||subName(b.group))}</span><span class="cg-title">${esc(b.title)}</span><span class="cg-foot">${b.kind==='school'?'qytaphana69':esc(b.source||'')}</span></div>`;
  const img=b.cover?`<img src="${esc(b.cover)}" alt="" ${eager?'':'loading="lazy"'} decoding="async" data-cover-img>`:'';
  return `<div class="cover ${size}" data-cover="${b.id}">${gen}${img}</div>`;
}
function statusHTML(b){
  if(b.kind==='school')return `<span class="status is-fund"><i></i>${t('stFund')}</span>`;
  if(b.readable&&b.kind!=='school')return `<span class="status is-read"><i></i>${t('stReadHere')}</span>`;
  if(b.kind==='wish')return `<span class="status is-online"><i></i>${t('stWish')}</span>`;
  return `<span class="status is-online"><i></i>${b.kind==='resource'?t('stResource'):t('stOnline')}</span>`;
}
function bookCard(b,i=0,{status=true,cls=''}={}){
  return `<a class="book ${cls}" href="#/book/${b.id}" data-book="${b.id}" style="--i:${i}">${coverHTML(b)}<span class="book-meta"><span class="book-title">${esc(b.title)}</span><span class="book-author">${esc(b.author||subName(b.group))}</span>${status?statusHTML(b):''}</span></a>`;
}
document.addEventListener('error',e=>{const img=e.target;if(img.tagName==='IMG'&&img.hasAttribute('data-cover-img'))img.remove();},true);
document.addEventListener('load',e=>{const img=e.target;if(img.tagName==='IMG'&&img.hasAttribute('data-cover-img'))img.classList.add('is-loaded');},true);
new MutationObserver(()=>{$$('img[data-cover-img]:not(.is-loaded)').forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add('is-loaded');});}).observe(document.body,{childList:true,subtree:true});

/* ================================================================== favourites & ratings (device only) */
const FAV_KEY='kitaphana-favorites',RATE_KEY='kitaphana-ratings';
const favs = () => store.json(FAV_KEY,[]).filter(id=>byId[id]);
const isFav = id => favs().includes(id);
function toggleFav(id){const list=favs();const on=!list.includes(id);if(on&&!requireAccount(t('askFav')))return false;store.setJson(FAV_KEY,on?[...list,id]:list.filter(x=>x!==id));updateFavUI();toast(t(on?'favAdded':'favRemoved'));return on;}
function favButton(id,cls='btn btn-quiet'){const on=isFav(id);return `<button type="button" class="${cls} fav-btn ${on?'is-on':''}" data-fav="${id}" aria-pressed="${on}">${icon('bookmark')}<span>${t(on?'favOn':'favAdd')}</span></button>`;}
function updateFavUI(){
  const n=favs().length;const c=$('#favCount');c.textContent=n;c.hidden=!n;
  $$('[data-fav]').forEach(b=>{const on=isFav(b.dataset.fav);b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));const s=b.querySelector('span');if(s)s.textContent=t(on?'favOn':'favAdd');});
  if(currentRoute.name==='favorites')renderFavorites();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(b){e.preventDefault();toggleFav(b.dataset.fav);}});
const ratings = () => store.json(RATE_KEY,{});

/* ================================================================== static text */
/* book numbers on the page: also count the books the librarian added in the panel */
function updateCounts(){
  $$('[data-count="school"]').forEach(n=>n.textContent=schoolItems.length);
  {const ob=onlineItems.filter(b=>b.kind==='online').length;const pk={school:schoolItems.length,online:ob,res:onlineItems.length-ob,all:schoolItems.length+onlineItems.length};$$('[data-pk-count]').forEach(n=>{const v=pk[n.dataset.pkCount];if(v!=null)n.textContent=v;});}
}
function applyText(){
  document.documentElement.lang=lang;
  $$('[data-i18n]').forEach(el=>{const v=T[lang][el.dataset.i18n];if(typeof v==='string')el.innerHTML=v;});
  $$('[data-i18n-placeholder]').forEach(el=>{const v=T[lang][el.dataset.i18nPlaceholder];if(typeof v==='string')el.placeholder=v;});
  $$('[data-i18n-aria]').forEach(el=>{const v=T[lang][el.dataset.i18nAria];if(typeof v==='string')el.setAttribute('aria-label',v);});
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  updateCounts();
  $$('[data-count="online"]').forEach(n=>n.textContent=onlineItems.length);
  $$('[data-school-name]').forEach(n=>n.textContent=L(META.school?.name));
  $$('[data-school-lib]').forEach(n=>n.textContent=L(META.school?.libraryOf));
}

/* ================================================================== reveal */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px',threshold:.08}) : null;
function observe(root=document){$$('[data-reveal]:not(.is-in)',root).forEach(el=>io?io.observe(el):el.classList.add('is-in'));}

/* ================================================================== HOME */
function renderRecommend(){
  $('#mkCards').innerHTML=RECOMMEND.filter(r=>byId[r.item.id]).map((r,i)=>`<a class="mk-card" href="#/book/${r.item.id}" data-book="${r.item.id}" data-reveal style="--i:${i}">
    <span class="mk-card-cover">${coverHTML({...r.item,title:r.title,author:r.author,cover:r.cover},{size:'is-mk',eager:true})}</span>
    <span class="mk-card-text"><b>${esc(r.title)}</b><em>${esc(r.author)}</em><i class="mk-dash" aria-hidden="true"></i>${statusHTML(r.item)}</span></a>`).join('');
}
function setupHeroDepth(){
  const hero=$('.mk-hero');const art=$('.mk-art img');
  if(!hero||!art||!matchMedia('(pointer:fine)').matches)return;
  let raf=0,tx=0,ty=0;
  hero.addEventListener('pointermove',e=>{
    if(reduced.matches)return;const r=hero.getBoundingClientRect();
    tx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(r.width/2)));ty=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(r.height/2)));
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;art.style.transform=`perspective(1400px) rotateY(${(tx*7).toFixed(2)}deg) rotateX(${(-ty*5).toFixed(2)}deg) translate3d(${(tx*-6).toFixed(1)}px,${(ty*-5).toFixed(1)}px,0)`;});
  });
  hero.addEventListener('pointerleave',()=>{art.style.transform='';});
}
$('#heroSearch').addEventListener('submit',e=>{e.preventDefault();const q=$('#heroQuery').value.trim();const h='#/catalog'+(q?'?q='+encodeURIComponent(q):'');if(document.body.classList.contains('intro')&&typeof openSite==='function'){introTarget=h;openSite();}else location.hash=h;});

function bookOfDay(){
  const pool=(META.bookOfDayPool||[]).map(byNum).filter(Boolean);if(!pool.length)return null;
  const d=new Date();const idx=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
  return pool[idx%pool.length];
}
function renderBookOfDay(){
  const main=bookOfDay();const box=$('#pickBlock');if(!main){$('#bookOfDay').hidden=true;return;}
  const more=((META.librarianPick||{}).more||[]).map(byNum).filter(b=>b&&b!==main);
  const note=n=>L((META.librarianNotes||{})[n]);
  box.innerHTML=`
    <a class="pick-cover" href="#/book/${main.id}" data-book="${main.id}" data-reveal>${coverHTML(main,{size:'is-lg'})}</a>
    <div class="pick-copy" data-reveal style="--i:1">
      <p class="eyebrow">${t('bodLabel')} · ${esc(fmtDate(todayKey()))}</p>
      <h2 class="pick-title" id="bodTitle">${esc(main.title)}</h2>
      <p class="pick-author">${esc(main.author)}</p>
      ${main.about?`<p class="pick-about">${esc(L(main.about))}</p>`:''}
      ${note(main.num)?`<blockquote class="pick-note">${esc(note(main.num))}</blockquote>`:''}
      <div class="pick-actions">
        <a class="btn btn-light" href="#/book/${main.id}" data-book="${main.id}"><span>${t('moreAbout')}</span>${icon('arrow')}</a>
        ${main.openable?`<button class="btn btn-outline-light" type="button" data-read="${main.id}">${icon('book')}<span>${t('readOnline')}</span></button>`:''}
        ${favButton(main.id,'btn btn-outline-light')}
      </div>
    </div>
    ${more.length?`<div class="pick-more" data-reveal style="--i:2"><p class="eyebrow">${t('pickMore')}</p>
      <ul>${more.map(b=>`<li><a href="#/book/${b.id}" data-book="${b.id}">${coverHTML(b,{size:'is-xs'})}<span><b>${esc(b.title)}</b><small>${esc(b.author)}</small>${note(b.num)?`<em>${esc(note(b.num))}</em>`:''}</span></a></li>`).join('')}</ul></div>`:''}`;
}
function renderTrending(){
  const items=(META.trending||[]).map(byNum).filter(Boolean);
  $('#trendingShelf').innerHTML=items.map((b,i)=>`<div class="shelf-item" data-reveal style="--i:${i}"><span class="shelf-rank">${String(i+1).padStart(2,'0')}</span>${bookCard(b,i)}</div>`).join('');
}
function renderArrivals(){
  const fixed=(META.newArrivals||[]).map(byNum).filter(Boolean);
  const items=[...ALL.filter(b=>b.isNew),...fixed].slice(0,Math.max(fixed.length,4));
  $('#arrivals').innerHTML=items.map((b,i)=>`<li data-reveal style="--i:${i}"><a href="#/book/${b.id}" data-book="${b.id}" class="arrival">${coverHTML(b,{size:'is-xs'})}<span class="arrival-text"><span class="arrival-title">${esc(b.title)}</span><span class="arrival-author">${esc(b.author)}</span></span><span class="arrival-section">${esc(subName(b.group))}</span><span class="arrival-format">${esc(b.format)}</span>${icon('arrow','i arrival-arrow')}</a></li>`).join('');
}

/* collections */
function collectionItems(c){
  if(!c)return [];
  if(c.books)return c.books.map(byNum).filter(Boolean);
  const q=c.query||{};let items=ALL;
  if(q.section)items=items.filter(b=>b.section===q.section);
  if(q.group)items=items.filter(b=>b.group===q.group);
  if(q.genre)items=items.filter(b=>b.genre===q.genre);
  if(q.grade)items=items.filter(b=>b.grades.includes(q.grade));
  if(q.kind==='online')items=items.filter(b=>b.kind!=='school');
  if(q.kind==='school')items=items.filter(b=>b.kind==='school');
  if(q.mood)items=moodBooks(q.mood);
  return items.slice().sort(schoolFirst);
}
const collections = () => META.collections||[];
function collRow(c,i){
  const items=collectionItems(c);const fan=items.slice(0,3);
  return `<a class="coll" href="#/collection/${c.id}" data-reveal style="--i:${i}">
    <span class="coll-fan">${fan.map((b,j)=>`<span class="cf cf-${j}">${coverHTML(b,{size:'is-xs'})}</span>`).join('')||'<span class="cf-empty"></span>'}</span>
    <span class="coll-text"><small>${t('kind_'+c.kind)}</small><b>${esc(L(c.title))}</b><span>${esc(L(c.lead))}</span></span>
    <span class="coll-count">${items.length}</span>${icon('arrow','i coll-arrow')}</a>`;
}
function renderCollectionsPreview(){
  const pick=['kazakh-classics','school-life','history','growth','fairy-tales','world-online'].map(id=>collections().find(c=>c.id===id)).filter(Boolean);
  $('#collectionsPreview').innerHTML=pick.map(collRow).join('');
}
function renderCollectionsPage(){
  const kinds=['theme','genre','age','mood'];
  $('#view-collections').innerHTML=`<div class="wrap page">
    <nav class="crumbs"><a href="#/">${t('navHome')}</a><span>/</span><span>${t('navCollections')}</span></nav>
    <h1 class="page-title">${t('collectionsTitle')}</h1><p class="page-lead">${t('collectionsLead')}</p>
    ${kinds.map(k=>{const list=collections().filter(c=>c.kind===k);return list.length?`<section class="coll-section"><h2 class="coll-h">${t('kind_'+k)}</h2><div class="coll-grid">${list.map(collRow).join('')}</div></section>`:'';}).join('')}
  </div>`;
  document.title=`${t('navCollections')} — qytaphana69`;
}
function renderCollectionPage(id){
  const c=collections().find(x=>x.id===id);const view=$('#view-collection');
  if(!c){view.innerHTML=`<div class="wrap page"><h1 class="page-title">${t('notFound')}</h1><a class="text-link" href="#/collections"><span>${t('allCollections')}</span>${icon('arrow')}</a></div>`;return;}
  const items=collectionItems(c);const fund=items.filter(b=>b.kind==='school').length;
  view.innerHTML=`<div class="wrap page">
    <a class="back-link" href="#/collections">${icon('arrow-left')}<span>${t('allCollections')}</span></a>
    <p class="eyebrow page-eyebrow">${t('kind_'+c.kind)}</p>
    <h1 class="page-title">${esc(L(c.title))}</h1><p class="page-lead">${esc(L(c.lead))}</p>
    ${items.length?`<p class="result-count">${esc(tf('collCount',fund,items.length-fund))}</p><div class="catalog-grid is-anim">${items.map((b,i)=>bookCard(b,Math.min(i,16))).join('')}</div>`
      :`<div class="empty"><p>${t('collEmpty')}</p><div class="empty-actions"><a class="btn btn-primary" href="#/catalog"><span>${t('navCatalog')}</span>${icon('arrow')}</a></div></div>`}
  </div>`;
  document.title=`${L(c.title)} — qytaphana69`;
}

/* school programme tabs */
let currentGrade='5-7';
function renderProgram(animate=false){
  const grid=$('#programGrid');
  const items=((META.grades||{})[currentGrade]||[]).map(byNum).filter(Boolean);
  const draw=()=>{grid.innerHTML=items.map((b,i)=>bookCard(b,i)).join('');grid.classList.remove('is-out','is-anim');if(animate&&!reduced.matches){void grid.offsetWidth;grid.classList.add('is-anim');}};
  $$('#gradeTabs [role=tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.grade===currentGrade)));
  moveInk();
  if(animate&&!reduced.matches){grid.classList.add('is-out');setTimeout(draw,140);}else draw();
}
function moveInk(){const tabs=$('#gradeTabs');const sel=$('[aria-selected="true"]',tabs);const ink=$('.tabs-ink',tabs);if(!sel||!ink)return;ink.style.width=sel.offsetWidth+'px';ink.style.transform=`translateX(${sel.offsetLeft}px)`;}

/* sections I–V */
function renderGenres(){
  const list=$('#genreList');
  list.innerHTML=ROMANS.map((r,i)=>{
    const n=ALL.filter(b=>b.section===r).length;
    const subs=GROUPS[r].subs.filter(s=>ALL.some(b=>b.group===s[0])).map(s=>`<a href="#/catalog?s=${r}&sub=${s[0]}">${esc(s[lang==='ru'?1:lang==='kk'?2:3])}</a>`).join('');
    return `<li data-reveal style="--i:${i}" data-genre="${r}"><a class="genre-main" href="#/catalog?s=${r}"><span class="genre-no">${r}</span><span class="genre-name">${esc(sectionName(r))}</span><span class="genre-count">${n}</span>${icon('arrow','i genre-arrow')}</a><div class="genre-subs">${subs}</div></li>`;
  }).join('');
  const preview=$('#genrePreview');
  const show=r=>{
    const items=ALL.filter(b=>b.section===r&&b.cover).concat(ALL.filter(b=>b.section===r&&!b.cover)).slice(0,3);
    preview.innerHTML=items.map((b,i)=>`<div class="gp gp-${i}">${coverHTML(b)}</div>`).join('');
    $$('#genreList li').forEach(li=>li.classList.toggle('is-hover',li.dataset.genre===r));
  };
  $$('#genreList li').forEach(li=>{li.addEventListener('mouseenter',()=>show(li.dataset.genre));li.addEventListener('focusin',()=>show(li.dataset.genre));});
  show('II');
}

/* «Что почитать?» — two taps, a book appears at once and the list is never empty */
const picker={level:'',mood:'',seed:Math.floor(Math.random()*1000)};
const PK_ICONS={wonder:'<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 16v4M16.5 18h4"/>',adventure:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',learn:'<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',cozy:'<path d="M4.5 10h12v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 11h1.5a2.5 2.5 0 0 1 0 5h-1.5M8.5 3.5c0 1.2 1 1.6 1 2.8M12.5 3.5c0 1.2 1 1.6 1 2.8"/>',any:'<path d="M4 7h3.5c4.5 0 4.5 10 9 10H20M4 17h3.5c1.6 0 2.6-1.3 3.4-3M13.1 10c.8-1.7 1.8-3 3.4-3H20M17.5 4.5 20 7l-2.5 2.5M17.5 14.5 20 17l-2.5 2.5"/>'};
const PK_MOODS=['wonder','adventure','learn','cozy','any'];
/* which genres suit a mood (about the content, never about age) */
const MOOD_GENRES={wonder:['fairy','prose','poetry'],adventure:['prose','historical','fairy'],learn:['nonfiction','encyclopedia','historical'],cozy:['prose','poetry','fairy'],any:['fairy','prose','poetry','historical','nonfiction']};
function buildPickerForm(){
  const chip=(grp,v,label,on)=>`<button type="button" class="pk-chip${on?' is-on':''}" data-pk="${grp}" data-v="${v}" aria-pressed="${on}">${label}</button>`;
  $('#pkLevel').innerHTML=chip('level','',esc(t('pkAnyone')),!picker.level)+LEVELS.map(l=>chip('level',l,esc(t('lvl_'+l)),picker.level===l)).join('');
  $('#pkMood').innerHTML=PK_MOODS.map(m=>chip('mood',m,`<svg class="pk-ico" viewBox="0 0 24 24" aria-hidden="true">${PK_ICONS[m]}</svg><span>${esc(t(m==='any'?'moodAll':MOOD_KEY[m]))}</span>`,picker.mood===m)).join('');
}
function shuffleSeeded(arr,seed){const a=arr.slice();let s=seed+1;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pickerCandidates(){
  const mood=picker.mood||'any';
  let pool=ALL.filter(b=>b.kind!=='wish'&&(b.kind==='school'||b.readable));
  if(picker.level){const lv=pool.filter(b=>b.level===picker.level);if(lv.length)pool=lv;}
  const direct=mood==='any'?[]:pool.filter(b=>(moodsOf[b.id]||[]).includes(mood));
  const near=pool.filter(b=>!direct.includes(b)&&MOOD_GENRES[mood].includes(b.genre));
  const rest=pool.filter(b=>!direct.includes(b)&&!near.includes(b));
  const nice=b=>(b.cover?2:0)+(b.readable?1:0);
  const tier=list=>shuffleSeeded(list,picker.seed).sort((a,b)=>nice(b)-nice(a));
  const out=[...tier(direct),...tier(near),...tier(rest)];out.top=Math.min(direct.length||near.length||out.length,6);return out;
}
function renderPicker(animate=false){
  const box=$('#pickerResult');
  const list=pickerCandidates();
  const draw=()=>{
    if(!list.length){box.innerHTML=`<p class="picker-hint">${t('pickerNone')}</p>`;return;}
    const start=picker.seed%(list.top||1);
    const b=list[start];const more=list.filter(x=>x!==b).slice(0,3);
    const tags=[b.genre?t('g_'+b.genre):'',b.level?t('lvl_'+b.level):'',...(moodsOf[b.id]||[]).map(m=>t(MOOD_KEY[m]))].filter(Boolean);
    box.innerHTML=`<div class="pr">
      <a class="pr-cover" href="#/book/${b.id}" data-book="${b.id}">${coverHTML(b,{size:'is-md'})}</a>
      <div class="pr-text">
        <a class="pr-title" href="#/book/${b.id}" data-book="${b.id}">${esc(b.title)}</a>
        <p class="book-author">${esc(b.author||subName(b.group))}</p>${statusHTML(b)}
        <p class="pr-tags">${tags.map(x=>`<span>${esc(x)}</span>`).join('')}</p>
        ${b.about?`<p class="pr-about">${esc(L(b.about))}</p>`:''}
        <div class="pr-actions"><a class="btn btn-primary" href="#/book/${b.id}" data-book="${b.id}"><span>${t('moreAbout')}</span>${icon('arrow')}</a>
        ${list.length>1?`<button type="button" class="btn btn-quiet" id="pickerAnother">${icon('shuffle')}<span>${t('pickerAnother')}</span></button>`:''}</div>
      </div></div>
      ${more.length?`<div class="pk-more"><p class="eyebrow">${t('pickerMore')}</p><div class="pk-more-row">${more.map(x=>`<a class="pk-mini" href="#/book/${x.id}" data-book="${x.id}">${coverHTML(x,{size:'is-sm'})}<span><b>${esc(x.title)}</b><small>${esc(x.author||subName(x.group))}</small></span></a>`).join('')}</div></div>`:''}`;
    $('#pickerAnother')?.addEventListener('click',()=>{picker.seed+=1+Math.floor(Math.random()*5);renderPicker(true);});
    box.classList.remove('is-out');
  };
  if(animate&&!reduced.matches&&box.children.length){box.classList.add('is-out');setTimeout(draw,140);}else draw();
}
$('#picker').addEventListener('click',e=>{const c=e.target.closest('[data-pk]');if(!c)return;picker[c.dataset.pk]=c.dataset.v;picker.seed=Math.floor(Math.random()*1000);buildPickerForm();renderPicker(true);
  if(c.dataset.pk==='mood'&&matchMedia('(max-width:760px)').matches)setTimeout(()=>{const r=$('#pickerResult');const y=r.getBoundingClientRect().top+scrollY-80;scrollTo({top:y,behavior:reduced.matches?'auto':'smooth'});},180);});

/* news */
let newsFilter='all';
const NEWS_TYPES=['library','school','meeting','contest'];
const newsFile=n=>n.file?`<a class="bp-doc btn btn-quiet btn-sm" href="${esc(n.file)}" target="_blank" rel="noopener">${icon('book')}<span>${esc(t('bpDoc').replace(' (PDF)',''))}</span></a>`:'';
const newsExtra=n=>n.media?`<div class="news-extra">${postMediaHTML({images:n.media.images||[],videos:n.media.videos||[]})}${postDocsHTML({docs:n.media.docs||[]})}${postLinksHTML({links:n.media.links||[]})}</div>`:'';
function renderNews(){
  const all=(META.news||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))||String(b.updated_at||'').localeCompare(String(a.updated_at||'')));
  $('#newsFilters').innerHTML=['all',...NEWS_TYPES.filter(ty=>all.some(n=>n.type===ty))].map(ty=>`<button type="button" class="chip ${ty===newsFilter?'is-active':''}" aria-pressed="${ty===newsFilter}" data-news="${ty}">${t(ty==='all'?'newsAll':'news_'+ty)}</button>`).join('');
  const items=all.filter(n=>newsFilter==='all'||n.type===newsFilter);
  const lead=items.find(n=>n.image);const rest=items.filter(n=>n!==lead);
  const meta=n=>`<p class="news-meta"><span>${t('news_'+n.type)}</span><time datetime="${esc(n.date)}">${esc(fmtDate(n.date,{day:'numeric',month:'long',year:'numeric'}))}</time>${n.demo?`<span class="tag-sample">${t('sample')}</span>`:''}</p>`;
  const title=n=>n.link?`<a href="${esc(n.link)}">${esc(L(n.title))}</a>`:esc(L(n.title));
  $('#newsList').innerHTML=(lead?`<article class="news-item has-photo" data-reveal>${lead.link?`<a class="news-photo" href="${esc(lead.link)}">`:`<div class="news-photo" data-photo="${esc(lead.image)}">`}<img src="${esc(lead.image)}" alt="" loading="lazy" decoding="async">${lead.link?'</a>':'</div>'}<div class="news-text">${meta(lead)}<h3>${title(lead)}</h3><p>${esc(L(lead.text))}</p>${newsFile(lead)}${newsExtra(lead)}</div></article>`:'')+
    rest.map((n,i)=>`<article class="news-item${n.image?' has-thumb':''}" data-reveal style="--i:${i}">${n.image?`<button type="button" class="news-thumb" data-photo="${esc(n.image)}"><img src="${esc(n.image)}" alt="" loading="lazy" decoding="async"></button>`:''}<div>${meta(n)}<h3>${title(n)}</h3><p>${esc(L(n.text))}</p>${newsFile(n)}${newsExtra(n)}</div></article>`).join('');
  $('#newsEmpty').hidden=items.length>0;
}
$('#newsFilters').addEventListener('click',e=>{const b=e.target.closest('[data-news]');if(!b)return;newsFilter=b.dataset.news;renderNews();$$('#newsList [data-reveal]').forEach(el=>el.classList.add('is-in'));if(!reduced.matches)$('#newsList').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.7,.2,1)'});});

/* about the library — only shows data the school has filled in */
/* library videos: big play button, one video plays at a time */
$$('.film').forEach(f=>{const v=$('video',f),btn=$('.film-play',f);
  btn.addEventListener("click",()=>{v.controls=true;v.play().catch(()=>{});});
  v.addEventListener('play',()=>{f.classList.add('is-playing');$$('.film video').forEach(o=>{if(o!==v&&!o.paused)o.pause();});});
  v.addEventListener('ended',()=>f.classList.toggle('is-playing',false));
});
function renderAbout(){
  const lib=META.library||{};const img=$('#schoolPhoto');if(META.school?.photo&&!img.getAttribute('src'))img.src=META.school.photo;
  const ph=(text)=>`<p class="to-fill"><span class="to-fill-tag">${t('toFill')}</span>${esc(text)}</p>`;
  let hours=ph(t('hoursEmpty'));
  if(Array.isArray(lib.hours)&&lib.hours.length===7){
    const now=new Date();const d=(now.getDay()+6)%7;const mins=now.getHours()*60+now.getMinutes();const toM=s=>{const[a,b]=s.split(':').map(Number);return a*60+b;};
    // the last day of the month is a cleaning day (catalog-meta.js → library.cleaningDay)
    const cleaning=lib.cleaningDay==='last'&&new Date(now.getFullYear(),now.getMonth()+1,0).getDate()===now.getDate();
    const h=lib.hours[d];const open=!cleaning&&h&&mins>=toM(h[0])&&mins<toM(h[1]);
    hours=`<p class="open-state"><span class="dot ${open?'is-open':''}"></span><b>${t(cleaning?'cleaningToday':open?'openNow':'closedNow')}</b>${open?` · ${esc(tf('until',h[1]))}`:''}</p><table class="hours-table"><tbody>${lib.hours.map((x,i)=>`<tr class="${i===d?'is-today':''}"><th scope="row">${t('days')[i]}${i===d?` <small>· ${t('today')}</small>`:''}</th><td>${x?`${esc(x[0])} – ${esc(x[1])}`:t('dayOff')}</td></tr>`).join('')}</tbody></table>${lib.cleaningDay==='last'?`<p class="cleaning-note">${esc(t('cleaningNote'))}</p>`:''}`;
  }
  const rules=L(lib.rules);const rulesHTML=Array.isArray(rules)&&rules.length?`<ol class="rules">${rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ol>`:ph(t('rulesEmpty'));
  const c=lib.contacts;const contacts=c&&(c.room||c.phone||c.email)?`<dl class="facts">${c.room?`<div><dt>${t('room')}</dt><dd>${esc(c.room)}</dd></div>`:''}${c.phone?`<div><dt>${t('phone')}</dt><dd><a href="tel:${esc(c.phone.replace(/\s/g,''))}">${esc(c.phone)}</a></dd></div>`:''}${c.email?`<div><dt>${t('email')}</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>`:''}</dl>`:ph(t('contactsEmpty'));
  const lb=lib.librarian;const librarian=lb&&lb.name?`<p class="librarian"><b>${esc(lb.name)}</b><span>${esc(L(lb.role)||t('librarianTitle'))}</span></p>`:ph(t('librarianEmpty'));
  $('#aboutInfo').innerHTML=[['hoursTitle',hours],['rulesTitle',rulesHTML],['contactsTitle',contacts],['librarianTitle',librarian]].map(([k,h])=>`<div class="about-block"><h3>${t(k)}</h3>${h}</div>`).join('');
}

/* ================================================================== MARATHON */
const TIMER_KEY='kitaphana-timer',MARATHON_KEY='kitaphana-marathon',TIMER_BOOK_KEY='kitaphana-timer-book';
const timer={state:'idle',iv:null,end:0,remaining:1200,session:20,lastSaved:-1};
const tInput=$('#readingMinutes');
function loadMarathon(){
  const m=store.json(MARATHON_KEY,null);if(m&&Array.isArray(m.days))return {days:[...new Set(m.days)],minutes:m.minutes||{}};
  // migrate the old per-day minutes from the previous site version (completed sessions only)
  const days=[],minutes={};
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);const mm=/^kitaphana-reading-(\d{4}-\d{2}-\d{2})$/.exec(k);if(mm&&Number(localStorage.getItem(k))>0){days.push(mm[1]);minutes[mm[1]]=Number(localStorage.getItem(k));}}}catch{}
  const res={days:[...new Set(days)].sort(),minutes};store.setJson(MARATHON_KEY,res);return res;
}
function streakOf(days){
  const set=new Set(days);const d=new Date();if(!set.has(todayKey(d)))d.setDate(d.getDate()-1);
  let n=0;while(set.has(todayKey(d))){n++;d.setDate(d.getDate()-1);}return n;
}
function renderMarathonStats(){
  const m=loadMarathon();const today=todayKey();const done=m.days.includes(today);
  $('#msToday').innerHTML=`<span class="ms-badge ${done?'is-done':''}">${icon(done?'check':'clock')}</span><b>${t(done?'msTodayDone':'msTodayTodo')}</b>`;
  $('#msDays').textContent=m.days.length;$('#msStreak').textContent=streakOf(m.days);$('#msMinutes').textContent=m.minutes[today]||0;
  const week=[];const d=new Date();d.setDate(d.getDate()-6);
  for(let i=0;i<7;i++){const k=todayKey(d);week.push(`<li class="${m.days.includes(k)?'is-done':''} ${k===today?'is-today':''}" title="${esc(fmtDate(k))}"><span>${t('weekdaysShort')[(d.getDay()+6)%7]}</span><i>${m.days.includes(k)?icon('check'):''}</i></li>`);d.setDate(d.getDate()+1);}
  $('#msWeek').innerHTML=week.join('');
}
const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
function saveTimer(){
  if(timer.state==='running'||timer.state==='paused')store.setJson(TIMER_KEY,{state:timer.state,remaining:timer.remaining,session:timer.session});
  else store.del(TIMER_KEY);
}
function paintTimer(){
  $('#timerDisplay').textContent=fmt(timer.remaining);
  const total=Math.max(1,timer.session*60);const done=timer.state==='complete'?1:timer.state==='idle'?0:Math.max(0,Math.min(1,1-timer.remaining/total));
  const c=2*Math.PI*54;const f=$('#dialFill');f.style.strokeDasharray=c;f.style.strokeDashoffset=c*(1-done);
  $('.timer').classList.toggle('is-running',timer.state==='running');
  $('.timer').classList.toggle('is-paused',timer.state==='paused');
  const locked=timer.state==='running'||timer.state==='paused';
  tInput.disabled=locked;$$('#timerPresets .chip,[data-step]').forEach(b=>b.disabled=locked);
  $$('#timerPresets .chip').forEach(b=>b.classList.toggle('is-active',Number(b.dataset.min)===timer.session));
}
function timerLabels(){
  const k=timer.state==='running'?'timerPause':timer.state==='paused'?'timerResume':'timerStart';
  $('#timerLabel').textContent=t(k);$('#timerIcon use').setAttribute('href',timer.state==='running'?'#i-pause':'#i-play');
  $('#timerReset').disabled=timer.state==='idle';
}
function notice(msg){const n=$('#timerNotice');n.textContent=msg||'';n.hidden=!msg;}
function resetTimer(){clearInterval(timer.iv);timer.iv=null;timer.state='idle';timer.session=Math.max(1,Math.min(180,Math.round(Number(tInput.value))||8));tInput.value=timer.session;timer.remaining=timer.session*60;notice('');saveTimer();paintTimer();timerLabels();}
function completeTimer(){
  clearInterval(timer.iv);timer.iv=null;timer.state='complete';timer.remaining=0;saveTimer();
  const m=loadMarathon();const today=todayKey();const first=!m.days.includes(today);
  if(first)m.days.push(today);m.minutes[today]=(m.minutes[today]||0)+timer.session;store.setJson(MARATHON_KEY,m);
  paintTimer();timerLabels();renderMarathonStats();notice(t(first?'timerDone':'timerDoneAgain'));toast(t(first?'timerDone':'timerDoneAgain'));
}
function tick(){timer.remaining=Math.max(0,Math.ceil((timer.end-Date.now())/1000));paintTimer();if(timer.remaining!==timer.lastSaved){timer.lastSaved=timer.remaining;saveTimer();}if(timer.remaining===0)completeTimer();}
function startTimer(){
  if((timer.state==='idle'||timer.state==='complete')&&!requireAccount(t('askMarathon')))return;
  if(timer.state==='running'){timer.remaining=Math.max(0,Math.ceil((timer.end-Date.now())/1000));timer.state='paused';clearInterval(timer.iv);timer.iv=null;notice(t('timerPausedInfo'));saveTimer();paintTimer();timerLabels();return;}
  if(timer.state!=='paused'){const v=Number(tInput.value);if(!Number.isInteger(v)||v<1||v>180){toast(t('timerInvalid'));tInput.focus();return;}timer.session=v;timer.remaining=v*60;}
  notice('');timer.state='running';timer.end=Date.now()+timer.remaining*1000;timer.iv=setInterval(tick,250);timerLabels();tick();
}
function restoreTimer(){
  const s=store.json(TIMER_KEY,null);
  if(s&&s.remaining>0&&s.session>=1&&s.session<=180){
    // never count an unfinished session after a reload: it comes back paused
    timer.state='paused';timer.session=s.session;timer.remaining=Math.min(s.remaining,s.session*60);tInput.value=s.session;
    notice(tf('timerRestored',fmt(timer.remaining)));saveTimer();
  }else resetTimer();
  paintTimer();timerLabels();
}
function buildTimerControls(){
  $('#timerPresets').innerHTML=[5,8,10,15,20,30].map(m=>`<button type="button" class="chip" data-min="${m}">${m}</button>`).join('');
  const sel=$('#timerBook');const cur=store.get(TIMER_BOOK_KEY,'');
  const openable=schoolItems.filter(b=>b.openable).slice().sort((a,b)=>a.title.localeCompare(b.title,'kk'));
  sel.innerHTML=`<option value="">${esc(t('timerNoBook'))}</option>`+openable.map(b=>`<option value="${b.id}">${esc(b.title)}${b.author?' — '+esc(b.author):''}</option>`).join('');
  sel.value=byId[cur]?cur:'';$('#timerRead').hidden=!sel.value;
}
$('#timerStart').addEventListener('click',startTimer);
$('#timerReset').addEventListener('click',resetTimer);
$('#timerPresets').addEventListener('click',e=>{const b=e.target.closest('[data-min]');if(!b||b.disabled)return;tInput.value=b.dataset.min;resetTimer();});
tInput.addEventListener('change',()=>{if(timer.state==='idle'||timer.state==='complete')resetTimer();});
$$('[data-step]').forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;tInput.value=Math.max(1,Math.min(180,(Number(tInput.value)||8)+Number(b.dataset.step)));resetTimer();}));
$('#timerBook').addEventListener('change',e=>{store.set(TIMER_BOOK_KEY,e.target.value);$('#timerRead').hidden=!e.target.value;});
$('#timerRead').addEventListener('click',()=>openReader(byId[$('#timerBook').value]));

/* idea form: the suggestion goes to the library (Supabase table lib_ideas — anyone can send, only the librarian can read it) */
$('#ideaForm').addEventListener('submit',async e=>{e.preventDefault();const ta=$('#ideaText');const text=ta.value.trim().replace(/\s+/g,' ');
  if(text.length<3){toast(t('formEmpty'));ta.focus();return;}
  let last=0;try{last=+sessionStorage.getItem('qyt-idea-at')||0;}catch{}if(Date.now()-last<60000){toast(t('formWait'));return;}
  if(!Account.sb){toast(t('formFail'));return;}
  const btn=$('#ideaForm [type=submit]');btn.disabled=true;
  const kind=['book','event','feature','other'].includes($('#ideaType').value)?$('#ideaType').value:'other';
  const {error}=await Account.sb.from('lib_ideas').insert({kind,text:text.slice(0,600),lang});btn.disabled=false;
  if(error){console.warn('idea',error);toast(t('formFail'));return;}
  try{sessionStorage.setItem('qyt-idea-at',String(Date.now()));}catch{}toast(t('formToast'));ta.value='';});

/* ================================================================== CATALOG */
const filters={q:'',s:'all',sub:'',genre:'',l:'',a:'',lvl:'',g:'',sort:''};
function readFilters(p){filters.lvl=LEVELS.includes(p.get('lvl'))?p.get('lvl'):'';filters.q=p.get('q')||'';filters.s=ROMANS.includes(p.get('s'))?p.get('s'):'all';filters.sub=p.get('sub')||'';filters.genre=GENRES.includes(p.get('genre'))?p.get('genre'):'';filters.l=p.get('l')||'';filters.a=p.get('a')||'';filters.g=p.get('g')||'';filters.sort=p.get('sort')||'';}
function filtersToHash(){const p=new URLSearchParams();Object.entries(filters).forEach(([k,v])=>{if(v&&!(k==='s'&&v==='all'))p.set(k,v);});const qs=p.toString();return '#/catalog'+(qs?'?'+qs:'');}
function searchItems(q,pool=ALL){
  const nq=norm(q);if(!nq)return pool.slice();const words=nq.split(' ');
  return pool.map(b=>{if(!words.every(w=>b.hay.includes(w)))return null;const tl=norm(b.title);let s=0;if(tl.startsWith(nq))s+=6;else if(tl.includes(nq))s+=4;if(norm(b.author).includes(nq))s+=3;if(b.kind==='school')s+=1;return [b,s];})
    .filter(Boolean).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
}
function filtered(){
  let items=searchItems(filters.q);
  if(filters.s!=='all')items=items.filter(b=>b.section===filters.s);
  if(filters.sub)items=items.filter(b=>b.group===filters.sub);
  if(filters.genre)items=items.filter(b=>b.genre===filters.genre);
  if(filters.g)items=items.filter(b=>b.grades.includes(filters.g));
  if(filters.lvl)items=items.filter(b=>b.level===filters.lvl);
  if(filters.l)items=items.filter(b=>b.langs.includes(filters.l));
  if(filters.a==='fund')items=items.filter(b=>b.kind==='school');
  if(filters.a==='online')items=items.filter(b=>b.kind!=='school');
  if(filters.a==='read')items=items.filter(b=>b.readable);
  if(filters.sort==='new')items=items.slice().sort((a,b)=>schoolFirst(a,b)||String(b.num||'').localeCompare(String(a.num||'')));
  else if(!filters.q)items=items.slice().sort(schoolFirst);
  return items;
}
function buildCatalogChrome(){
  const onlineBooks=onlineItems.filter(b=>b.kind==='online').length;
  let add=$('.cat-add');if(!add){add=document.createElement('a');add.className='btn btn-primary cat-add';add.href='#/admin/book';$('#catTotal').after(add);}add.innerHTML=`${icon('plus')}<span>${esc(nb('add'))}</span>`;
  $('#catTotal').textContent=tf('catTotal',schoolItems.length,onlineBooks,onlineItems.length-onlineBooks);
  $('#sectionChips').innerHTML=`<button type="button" class="cat-tab" data-sec="all">${t('allBooks')}</button>`+ROMANS.map(r=>`<button type="button" class="cat-tab" data-sec="${r}">${esc(t('tab_'+r))}</button>`).join('');
  $('#fLevel').innerHTML=`<option value="">${esc(t('any'))}</option>`+LEVELS.map(l=>`<option value="${l}">${esc(t('lvl_'+l))}</option>`).join('');
  const opt=(v,l)=>`<option value="${v}">${esc(l)}</option>`;
  $('#fGenre').innerHTML=opt('',t('any'))+GENRES.filter(g=>ALL.some(b=>b.genre===g)).map(g=>opt(g,t('g_'+g))).join('');
  $('#fLang').innerHTML=opt('',t('any'))+opt('kk',t('langKk'))+opt('ru',t('langRu'))+opt('en',t('langEn'));
  $('#fAvail').innerHTML=opt('',t('anyAvail'))+opt('fund',t('availFund'))+opt('online',t('availOnline'))+opt('read',t('availRead'));
  $('#fGrade').innerHTML=opt('',t('any'))+opt('5-7','5–7')+opt('8-9','8–9')+opt('10-11','10–11');
}
function syncCatalogControls(){
  const s=$('#catSearch');if(s.value!==filters.q)s.value=filters.q;$('#catClear').hidden=!filters.q;
  $$('#sectionChips [data-sec]').forEach(c=>{const on=c.dataset.sec===filters.s;c.classList.toggle('is-active',on);c.setAttribute('aria-pressed',String(on));});
  const sub=$('#subChips');
  if(filters.s==='all'){sub.innerHTML='';sub.hidden=true;}
  else{const subs=GROUPS[filters.s].subs.filter(x=>ALL.some(b=>b.group===x[0]));sub.hidden=subs.length<2;
    sub.innerHTML=`<button type="button" class="chip is-sub" data-sub="">${t('allSubs')}</button>`+subs.map(x=>`<button type="button" class="chip is-sub" data-sub="${x[0]}">${esc(x[lang==='ru'?1:lang==='kk'?2:3])}</button>`).join('');
    $$('[data-sub]',sub).forEach(c=>{const on=c.dataset.sub===filters.sub;c.classList.toggle('is-active',on);c.setAttribute('aria-pressed',String(on));});}
  $('#fGenre').value=filters.genre;$('#fLang').value=filters.l;$('#fAvail').value=filters.a;$('#fGrade').value=filters.g;$('#fLevel').value=filters.lvl;
  const extra=!!(filters.sub||filters.genre||filters.l||filters.a||filters.g||filters.lvl);$('#filterDot').hidden=!extra;if(extra&&!filterOpened){filterOpened=true;setFilterPanel(true);}
  $('#fReset').hidden=!(filters.q||filters.s!=='all'||filters.genre||filters.l||filters.a||filters.g||filters.lvl);
}
let gridTimer=0;
function renderCatalog(animate=false){
  syncCatalogControls();
  const items=filtered();const box=$('#catResults');
  $('#resultCount').textContent=tf('found',items.length);
  // group by section I–V (or by subsection inside one section); empty groups are not shown
  const bySub=filters.s!=='all';
  const keys=bySub?GROUPS[filters.s].subs.map(s=>s[0]):ROMANS;
  const groups=keys.map(k=>({k,items:items.filter(b=>bySub?b.group===k:b.section===k)})).filter(g=>g.items.length);
  $('#jumpLinks').innerHTML=groups.length>1?groups.map(g=>`<a href="#cat-${g.k}" data-jump="cat-${g.k}">${bySub?esc(subName(g.k)):g.k} <b>${g.items.length}</b></a>`).join(''):'';
  const draw=()=>{
    let i=0;
    box.innerHTML=groups.map(g=>`<section class="cat-group" id="cat-${g.k}"><h2 class="cat-group-h">${bySub?'':`<span class="chip-no">${g.k}</span>`}${esc(bySub?subName(g.k):sectionName(g.k))}<small>${g.items.length}</small></h2><div class="catalog-grid">${g.items.map(b=>bookCard(b,Math.min(i++,16))).join('')}</div></section>`).join('');
    $('#catEmpty').hidden=items.length>0;
    box.classList.remove('is-out','is-anim');
    if(animate&&!reduced.matches){void box.offsetWidth;box.classList.add('is-anim');}
  };
  clearTimeout(gridTimer);
  if(animate&&!reduced.matches&&box.children.length){box.classList.add('is-out');gridTimer=setTimeout(draw,120);}else draw();
}
function updateFilters(patch,animate=true){Object.assign(filters,patch);history.replaceState(null,'',filtersToHash());currentRoute.key=location.hash;renderCatalog(animate);}
$('#catSearch').addEventListener('input',e=>updateFilters({q:e.target.value},false));
$('#catClear').addEventListener('click',()=>{updateFilters({q:''});$('#catSearch').focus();});
$('#sectionChips').addEventListener('click',e=>{const c=e.target.closest('[data-sec]');if(c)updateFilters({s:c.dataset.sec,sub:''});});
$('#subChips').addEventListener('click',e=>{const c=e.target.closest('[data-sub]');if(c)updateFilters({sub:c.dataset.sub});});
$('#fGenre').addEventListener('change',e=>updateFilters({genre:e.target.value}));
$('#fLang').addEventListener('change',e=>updateFilters({l:e.target.value}));
$('#fAvail').addEventListener('change',e=>updateFilters({a:e.target.value}));
$('#fGrade').addEventListener('change',e=>updateFilters({g:e.target.value}));
$('#fLevel').addEventListener('change',e=>updateFilters({lvl:e.target.value}));
let filterOpened=false;
function setFilterPanel(open){$('#filterPanel').hidden=!open;$('#filterToggle').setAttribute('aria-expanded',String(open));$('#filterToggle').classList.toggle('is-open',open);}
$('#filterToggle').addEventListener('click',()=>{filterOpened=true;setFilterPanel($('#filterPanel').hidden);});
$('#jumpLinks').addEventListener('click',e=>{const a=e.target.closest('[data-jump]');if(!a)return;e.preventDefault();document.getElementById(a.dataset.jump)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});});
const resetAll=()=>updateFilters({q:'',s:'all',sub:'',genre:'',l:'',a:'',lvl:'',g:'',sort:''});
$('#fReset').addEventListener('click',resetAll);
document.addEventListener('click',e=>{if(e.target.closest('[data-reset-filters]'))resetAll();});

/* ================================================================== BOOK PAGE */
function ratingHTML(b){
  const r=ratings()[b.id]||0;
  return `<div class="rating" data-rating="${b.id}"><h2>${t('rateTitle')}</h2>
    <div class="stars" role="radiogroup" aria-label="${esc(t('rateTitle'))}">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="${n===r}" aria-label="${n}/5" data-star="${n}" class="${n<=r?'is-on':''}">${icon('star')}</button>`).join('')}
    ${r?`<button type="button" class="text-btn" data-star="0">${t('rateClear')}</button>`:''}</div>
    <p class="fine-print">${t('rateNote')}</p></div>`;
}
function versionsHTML(b){
  if(b.kind!=='school')return '';const list=readerCandidates(b);if(list.length<2)return '';
  return `<div class="versions bp-in" style="--d:5"><h2>${t('versionsTitle')}</h2><ul>${list.map((f,i)=>`<li><span>${t('versionN')} ${i+1} · ${esc(f.split('.').pop().toUpperCase())}</span><button type="button" class="text-btn" data-read="${b.id}" data-file="${esc(f)}">${icon('book')}<span>${t('readOnline')}</span></button></li>`).join('')}</ul></div>`;
}
function renderBook(id){
  const b=byId[id];const view=$('#view-book');
  if(!b){view.innerHTML=`<div class="wrap book-page"><a class="back-link" href="#/catalog">${icon('arrow-left')}<span>${t('navCatalog')}</span></a><h1 class="bp-title">${t('notFound')}</h1><p class="bp-about">${t('notFoundText')}</p></div>`;document.title=t('notFound');return;}
  const langNames=b.langs.map(l=>t(l==='kk'?'langKk':l==='ru'?'langRu':'langEn')).join(', ');
  const wish=b.kind==="wish";
  const facts=wish?[]:[[t('sectionLabel'),`${b.section}. ${sectionName(b.section)} · ${subName(b.group)}`],[t('genreLabel'),t('g_'+b.genre)],[t('langLabel'),langNames]];
  if(b.kind==='school')facts.push([t('fmt'),b.format]);
  if(b.pages)facts.push([t('pagesLabel'),String(b.pages)]);
  if(b.grades.length)facts.push([t('gradeLabel'),b.grades.map(g=>g.replace('-','–')).join(', ')]);
  if(b.source)facts.push([t('sourceLabel'),b.source]);
  const avail=wish?`<li class="is-no"><i></i><span><b>${t('wishTitle')}</b><small>${t('wishHint')}</small></span></li>`:b.kind==='school'
    ?`<li class="is-yes"><i></i><span><b>${t('inLibrary')}</b><small>${t('inLibraryHint')}</small></span></li>${b.openable?`<li class="is-yes"><i></i><span><b>${t('eVersion')}</b><small>${t('eVersionHint')}</small></span></li>`:''}`
    :`${b.readable?`<li class="is-yes"><i></i><span><b>${t('readHere')}</b><small>${esc(b.localFile?t('readHereFile'):b.schoolTwin?t('readHereSchool'):b.embed?t('readHereEmbed'):t('readHereWs'))}</small></span></li>`:''}<li class="is-yes"><i></i><span><b>${t('onlineAt')}</b><small>${esc(b.source)}</small></span></li><li class="is-no"><i></i><span><b>${t('notInLibrary')}</b><small>${t('notInLibraryHint')}</small></span></li>`;
  const actions=wish?'':b.kind==='school'
    ?(b.openable?`<button class="btn btn-primary" type="button" data-read="${b.id}">${icon('book')}<span>${t('readOnline')}</span></button>`:'')
    :`${b.wsRu?`<button class="btn btn-primary" type="button" data-read="${b.id}" data-lang="ru">${icon('book')}<span>${t('readRu')}</span></button>${b.ws?`<button class="btn btn-quiet" type="button" data-read="${b.id}" data-lang="orig"><span>${t('readOrig')}</span></button>`:''}`:b.readable?`<button class="btn btn-primary" type="button" data-read="${b.id}">${icon('book')}<span>${t('readHereBtn')}</span></button>`:''}<a class="btn ${b.readable?'btn-quiet':'btn-primary'}" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer"><span>${t('openSource')}</span>${icon('external')}</a>`;
  const related=wish?[]:ALL.filter(x=>x.group===b.group&&x.id!==b.id).sort(schoolFirst).slice(0,6);
  view.innerHTML=`<article class="wrap book-page">
    <a class="back-link" href="#/catalog" data-back>${icon('arrow-left')}<span>${t('back')}</span></a>
    <div class="bp-grid">
      <div class="bp-cover">${coverHTML(b,{eager:true,size:'is-xl'})}</div>
      <div class="bp-info">
        <p class="eyebrow bp-in" style="--d:0">${wish?t('mkRec'):`${b.section} · ${esc(sectionName(b.section))}`}</p>
        <h1 class="bp-title bp-in" style="--d:1">${esc(b.title)}</h1>
        <p class="bp-author bp-in" style="--d:2">${esc(b.author||subName(b.group))}${b.authorCheck?` <small>(${t('authorCheck')})</small>`:''}</p>
        <div class="bp-status bp-in" style="--d:2">${statusHTML(b)}</div>
        ${b.about?`<p class="bp-about bp-in" style="--d:3">${esc(L(b.about))}</p>`:`<p class="bp-noabout bp-in" style="--d:3">${t('noAbout')}</p>`}
        <div class="bp-actions bp-in" style="--d:4">${actions}${favButton(b.id)}<button class="btn btn-quiet" type="button" data-copy>${icon('link')}<span>${t('copyLink')}</span></button>${!wish&&isLibrarian()?`<a class="btn btn-quiet adm-edit-link" href="#/admin/book?id=${encodeURIComponent(b.id)}">${icon('sliders')}<span>${a('editOnSite')}</span></a>`:''}</div>
        ${versionsHTML(b)}
        <div class="bp-panel bp-in" style="--d:5">
          <h2>${t('availTitle')}</h2>
          <ul class="avail">${avail}</ul>
          <dl class="facts">${facts.length?'':''}${facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        </div>
        <div class="bp-in" style="--d:6">${ratingHTML(b)}</div>
      </div>
    </div>
    ${related.length?`<section class="related"><h2>${t('related')}</h2><div class="related-grid">${related.map((x,i)=>bookCard(x,i)).join('')}</div></section>`:''}
  </article>`;
  view.querySelector('[data-copy]').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);toast(t('copied'));}catch{toast(location.href);}});
  view.querySelector('[data-back]').addEventListener('click',e=>{if(lastRoute&&lastRoute.key&&lastRoute.name!=='book'){e.preventDefault();history.back();}});
  document.title=`${b.title} — qytaphana69`;
}
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-star]');if(!s)return;const box=s.closest('[data-rating]');const id=box.dataset.rating;const n=Number(s.dataset.star);
  if(n&&!requireAccount(t('askRate')))return;
  const all=ratings();if(n)all[id]=n;else delete all[id];store.setJson(RATE_KEY,all);
  box.outerHTML=ratingHTML(byId[id]);if(n)toast(tf('rateSaved',n));
});

/* ================================================================== READING PATH
   A winding path with four stops; each level has its own look (playful → strict). */
const PATH_ICONS={junior:'<path d="M12 3.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2L12 15.4 7.4 17.8l.9-5.2L4.5 9l5.2-.7z"/>',middle:'<path d="M12 3 3 8l9 5 9-5zM6 10v5c3.5 3 8.5 3 12 0v-5"/>',senior:'<path d="M5 20V8l7-5 7 5v12M9 20v-6h6v6M3 20h18"/>',adult:'<path d="M4 5.5c2.6-1 5.6-1 8 1 2.4-2 5.4-2 8-1V19c-2.6-1-5.6-1-8 1-2.4-2-5.4-2-8-1z"/><path d="M12 6.5V20"/>'};
function levelItems(l){return ALL.filter(b=>b.level===l).sort(schoolFirst);}
function renderPath(level){
  const view=$('#view-path');const lv=LEVELS.includes(level)?level:null;
  const counts=Object.fromEntries(LEVELS.map(l=>{const it=levelItems(l);return [l,{fund:it.filter(b=>b.kind==='school').length,online:it.filter(b=>b.kind!=='school').length}];}));
  const none=ALL.filter(b=>!b.level).length;
  const stop=(l,i)=>`<a class="ps ps-${i+1} ${lv===l?'is-active':''}" href="#/path/${l}" data-level="${l}" style="--i:${i}">
      <span class="ps-medal lvl-${l}"><svg viewBox="0 0 24 24" aria-hidden="true">${PATH_ICONS[l]}</svg><i aria-hidden="true">✦</i></span>
      <span class="ps-card"><small>${t('pathStop')} ${i+1}</small><b>${esc(t('lvl_'+l))}</b><em>${esc(t('lvlHint_'+l))}</em><span>${esc(tf('pathCount',counts[l].fund,counts[l].online))}</span></span></a>`;
  view.innerHTML=`<div class="path-page">
    <div class="wrap path-top">
      <nav class="crumbs"><a href="#/">${t('navHome')}</a><span>/</span><a href="#/catalog">${t('navCatalog')}</a><span>/</span><span>${t('pathTitleShort')}</span></nav>
      <h1 class="page-title">${t('pathTitle')}</h1><p class="page-lead">${t('pathLead')}</p>
    </div>
    <div class="path-stats"><span><i class="dot is-open"></i><b>${schoolItems.length}</b> ${t('pathStatFund')}</span><span><b>${onlineItems.length}</b> ${t('pathStatOnline')}</span><span><b>4</b> ${t('pathStatLevels')}</span></div>
    <section class="path-scene" aria-label="${esc(t('pathTitle'))}">
      <div class="path-sun" aria-hidden="true"></div>
      <svg class="path-hills" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120C200 60 380 150 620 100S1000 40 1200 90V160H0z" fill="#f8e6bd"/><path d="M0 140C260 100 470 160 700 130S1050 100 1200 125V160H0z" fill="#f3d79a"/></svg>
      <svg class="path-road" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M120 110C520 90 880 150 820 260S170 330 200 470 860 520 840 650 150 720 180 860 520 960 600 950"/><path class="path-road-in" d="M120 110C520 90 880 150 820 260S170 330 200 470 860 520 840 650 150 720 180 860 520 960 600 950"/></svg>
      <svg class="path-deco path-books" viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="62" width="100" height="20" rx="4" fill="#9c6b45"/><rect x="18" y="42" width="92" height="20" rx="4" fill="#f2cf63" transform="rotate(-3 64 52)"/><rect x="14" y="22" width="90" height="20" rx="4" fill="#1c2370" transform="rotate(2 59 32)"/></svg>
      <svg class="path-deco path-tree" viewBox="0 0 100 150" aria-hidden="true"><rect x="45" y="80" width="10" height="66" rx="5" fill="#8b5e3c"/><circle cx="50" cy="62" r="34" fill="#f0c96a"/><circle cx="66" cy="38" r="22" fill="#e0b04a"/></svg>
      <div class="path-stops">${LEVELS.map(stop).join('')}</div>
      <p class="path-hint">${icon('external')}<span>${t('pathHint')}</span></p>
    </section>
    <div class="path-shelf-wrap" id="pathShelf"></div>
    <p class="wrap fine-print path-note">${esc(tf('pathNote',none))}</p>
  </div>`;
  if(lv)renderLevelShelf(lv);requestAnimationFrame(()=>$('#shelf-'+lv)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'}));
  document.title=`${lv?t('lvl_'+lv)+' — ':''}${t('pathTitleShort')} — qytaphana69`;
  requestAnimationFrame(()=>view.querySelector('.path-scene')?.classList.add('is-drawn'));
}
function renderLevelShelf(l){
  const box=$('#pathShelf');if(!box)return;const items=levelItems(l);
  box.innerHTML=`<section class="lvl-shelf lvl-${l}" id="shelf-${l}">
    <div class="wrap">
      <header class="lvl-head"><span class="lvl-badge"><svg viewBox="0 0 24 24" aria-hidden="true">${PATH_ICONS[l]}</svg></span><div><small>${t('pathStop')} ${LEVELS.indexOf(l)+1}</small><h2>${esc(t('lvl_'+l))}</h2><p>${esc(t('lvlLead_'+l))}</p></div><span class="lvl-count">${items.length} ${esc(tf('units',items.length))}</span></header>
      ${items.length?`<div class="lvl-grid">${items.map((b,i)=>`<a class="lvl-book" href="#/book/${b.id}" data-book="${b.id}" style="--i:${Math.min(i,16)}">${coverHTML(b)}<span class="lvl-meta"><b>${esc(b.title)}</b><small>${esc(b.author||subName(b.group))}</small>${statusHTML(b)}</span></a>`).join('')}</div>`
        :`<div class="empty"><p>${t('collEmpty')}</p><div class="empty-actions"><a class="btn btn-primary" href="#/catalog"><span>${t('navCatalog')}</span>${icon('arrow')}</a></div></div>`}
    </div></section>`;
}

/* ================================================================== READING HISTORY («Продолжить чтение»)
   Where each book was left off, kept on this device. With accounts this is the data that would be synced. */
const HIST_KEY='kitaphana-history';
function touchHistory(id,info){
  if(!byId[id])return;
  const h=store.json(HIST_KEY,{});const prev=h[id]||{};
  h[id]={...prev,...info,at:Date.now()};
  const keep=Object.entries(h).sort((a,b)=>b[1].at-a[1].at).slice(0,30);
  store.setJson(HIST_KEY,Object.fromEntries(keep));
  clearTimeout(touchHistory.t);touchHistory.t=setTimeout(renderContinue,400);
}
function historyLabel(e){
  if(e.page&&e.pages)return tf('contPage',e.page,e.pages);
  if(e.total&&e.idx)return tf('contChapter',e.idx,e.total);
  if(e.chapter)return e.chapter;
  return t('contStarted');
}
const historyPct=e=>e.page&&e.pages?Math.round(e.page/e.pages*100):e.total&&e.idx?Math.round(e.idx/e.total*100):0;
function renderContinue(){
  const box=$('#contList');if(!box)return;
  const list=Object.entries(store.json(HIST_KEY,{})).filter(([id])=>byId[id]).sort((a,b)=>b[1].at-a[1].at).slice(0,6);
  $('#continue').hidden=!list.length;
  box.innerHTML=list.map(([id,e])=>{const b=byId[id];const pct=historyPct(e);
    return `<article class="cont-item"><a href="#/book/${b.id}" data-book="${b.id}" class="cont-cover">${coverHTML(b,{size:'is-xs'})}</a>
      <div class="cont-text"><a href="#/book/${b.id}" data-book="${b.id}"><b>${esc(b.title)}</b></a><small>${esc(b.author||'')}</small>
        <div class="cont-bar" aria-hidden="true"><span style="width:${pct}%"></span></div><span class="cont-label">${esc(historyLabel(e))}</span></div>
      ${b.readable?`<button type="button" class="btn btn-primary" data-read="${b.id}"${e.variant?` data-lang="${e.variant}"`:''}><span>${t('contGo')}</span>${icon('arrow')}</button>`:''}</article>`;}).join('');
}

/* ================================================================== FAVOURITES */
function renderFavorites(){
  const list=favs().map(id=>byId[id]);
  $('#view-favorites').innerHTML=`<div class="wrap page">
    <nav class="crumbs"><a href="#/">${t('navHome')}</a><span>/</span><span>${t('favTitle')}</span></nav>
    <h1 class="page-title">${t('favTitle')}</h1><p class="page-lead">${t('favLead')}</p>
    ${list.length?`<p class="result-count">${list.length} ${esc(tf('units',list.length))}</p><div class="catalog-grid">${list.map((b,i)=>`<div class="fav-item">${bookCard(b,i)}<button type="button" class="text-btn" data-fav="${b.id}">${icon('close')}<span>${t('favRemove')}</span></button></div>`).join('')}</div>`
      :`<div class="empty">${icon('bookmark')}<p>${t('favEmpty')}</p><div class="empty-actions"><a class="btn btn-primary" href="#/catalog"><span>${t('navCatalog')}</span>${icon('arrow')}</a></div></div>`}
  </div>`;
  // the remove buttons say «Убрать», not «В избранном»
  $$('#view-favorites .fav-item [data-fav] span').forEach(s=>s.textContent=t('favRemove'));
  document.title=`${t('favTitle')} — qytaphana69`;
}

/* ================================================================== READER */
let reader=null,readerReturn=null;
const VIEWABLE=/\.(pdf|html?)$/i;
function readerCandidates(b){
  if(b.drive)return ['drive:'+b.drive];
  const list=[b.file,...(b.files||[])].filter(f=>f&&VIEWABLE.test(f));
  return [...new Set(list)];
}
const bookUrl=f=>/^(https?:\/\/|blob:)/.test(f)?f:'books/'+f.split('/').map(encodeURIComponent).join('/');
function openReader(b,startFile){
  if(b)touchHistory(b.id,{});
  if(!b||!(b.kind==='school'||b.localFile)||!b.openable)return;
  closeReader(true);readerReturn=document.activeElement;
  const el=document.createElement('div');el.className='reader';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',b.title);
  const touch=matchMedia('(pointer:coarse)').matches;
  el.innerHTML=`<div class="reader-bar"><div><b>${esc(b.title)}</b><small>${esc(b.author)}</small></div>
    <div class="reader-tools"><a class="btn btn-quiet reader-card" href="#/book/${b.id}" data-close-reader>${icon('arrow-left')}<span>${t('toCard')}</span></a><button type="button" class="icon-btn" data-close-reader aria-label="${t('close')}">${icon('close')}</button></div></div>
    <div class="reader-body"><div class="reader-state" data-state><p>${t('readerLoading')}</p></div></div>
    <p class="reader-note">${t('readerNote')}${touch?' '+t('readerMobile'):''}</p>`;
  document.body.append(el);reader=el;document.body.classList.add('no-scroll');
  requestAnimationFrame(()=>el.classList.add('is-open'));
  el.querySelector('button[data-close-reader]').focus();
  if(b.drive){const fr=document.createElement('iframe');fr.title=b.title;fr.src=`https://drive.google.com/file/d/${encodeURIComponent(b.drive)}/preview`;fr.setAttribute('allow','fullscreen');fr.setAttribute('allowfullscreen','');
    fr.addEventListener('load',()=>{if(reader!==el)return;el.querySelector('[data-state]').hidden=true;fr.classList.add('is-ready');},{once:true});el.querySelector('.reader-body').append(fr);return;}
  const all=readerCandidates(b);const cands=startFile&&all.includes(startFile)?[startFile,...all.filter(f=>f!==startFile)]:all;let sawFile=false;
  const fail=()=>{if(reader!==el)return;const noText=sawFile;el.querySelector('[data-state]').innerHTML=`${icon('alert','i state-icon')}<h2>${t(noText?'readerNoTextTitle':'readerFailTitle')}</h2><p>${t(noText?'readerNoText':'readerFail')}</p><div class="empty-actions"><a class="btn btn-primary" href="#/book/${b.id}" data-close-reader>${icon('arrow-left')}<span>${t('toCard')}</span></a><button type="button" class="btn btn-quiet" data-close-reader><span>${t('close')}</span></button></div>`;el.querySelector('[data-state]').hidden=false;el.querySelector('iframe')?.remove();};
  const tryAt=async i=>{
    if(reader!==el)return;if(i>=cands.length)return fail();
    const f=cands[i];const url=bookUrl(f);const isHTML=/\.html?$/i.test(f);
    try{const r=await fetch(url,{method:'HEAD'});if(!r.ok)return tryAt(i+1);}catch{/* file:// or offline — let the iframe try */}
    if(reader!==el)return;
    el.querySelector('iframe')?.remove();
    if(!isHTML){try{if(await mountPdf(el,url,b))return;}catch(err){if(reader!==el)return;el.__pdfTask?.destroy?.();el.__pdfWorker?.();el.querySelector('.pdf-view')?.remove();el.querySelector('.pdf-tools')?.remove();if(err?.name==='MissingPDFException'||err?.name==='InvalidPDFException')return tryAt(i+1);/* PDF.js unavailable (offline): use the browser viewer */}}
    const fr=document.createElement('iframe');fr.title=b.title;fr.setAttribute('referrerpolicy','no-referrer');
    if(isHTML)fr.setAttribute('sandbox','allow-same-origin');
    fr.addEventListener('load',()=>{
      if(reader!==el)return;
      if(isHTML){let len=0;try{len=(fr.contentDocument?.body?.textContent||'').trim().length;}catch{len=1000;}
        if(len<300){sawFile=true;fr.remove();return tryAt(i+1);}}
      el.querySelector('[data-state]').hidden=true;fr.classList.add('is-ready');
    },{once:true});
    fr.addEventListener('error',()=>tryAt(i+1),{once:true});
    if(isHTML&&/^(https?|blob):/.test(url)){try{const r=await fetch(url);if(!r.ok)return tryAt(i+1);const txt=new TextDecoder('utf-8').decode(await r.arrayBuffer());if(reader!==el)return;fr.srcdoc=txt;}catch{return fail();}}
    else fr.src=url+(isHTML?'':'#toolbar=0&navpanes=0&scrollbar=1');
    el.querySelector('.reader-body').append(fr);
  };
  tryAt(0);
}
function closeReader(instant=false){
  if(!reader)return;if(!instant&&Object.keys(store.json('kitaphana-history',{})).length)setTimeout(()=>askAccount(t('askRead')),350);try{reader.__pdfCleanup?.();reader.__pdfTask?.destroy?.();if(!reader.__pdfCleanup)reader.__pdfWorker?.();}catch{}if(typeof wsState!=='undefined')wsState=null;const el=reader;reader=null;unlockScroll();
  if(instant||reduced.matches)el.remove();else{el.classList.remove('is-open');setTimeout(()=>el.remove(),200);}
  readerReturn?.focus?.();
}
document.addEventListener('click',e=>{
  const r=e.target.closest('[data-read]');if(r){e.preventDefault();const b=byId[r.dataset.read];if(b&&b.readable)openBookFx(b,coverFor(b,r),()=>{if(b.kind==='school'||b.localFile)openReader(b,r.dataset.file);else if(b.schoolTwin)openReader(byNum(b.schoolTwin));else if(b.ws||b.wsRu)openWsReader(b,r.dataset.lang);else openEmbedReader(b);});return;}
  if(e.target.closest('[data-close-reader]'))closeReader();
});

/* ================================================================== PDF VIEWER (PDF.js)
   Big scanned books (up to 160 MB) froze the browser's built-in viewer because it loads the whole file.
   PDF.js asks the server only for the pages on screen (HTTP Range) and renders them in a worker. */
// PDF.js lives in vendor/pdfjs so the reader also works without internet; the CDN is a fallback.
const PDFJS_VER='4.10.38',PDFJS_LOCAL=new URL('vendor/pdfjs/',location.href).href,PDFJS_CDN=`https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFJS_VER}/build/`;
const PDF_POS_KEY='kitaphana-pdf-pos';
let pdfjsP=null,pdfWorkerURL=null;
function loadPdfjs(){
  const from=(base,ext)=>import(base+'pdf.min'+ext).then(lib=>{
    // module worker created from a blob, so a cross-origin worker script is allowed too
    pdfWorkerURL=URL.createObjectURL(new Blob([`import "${base}pdf.worker.min${ext}";`],{type:'text/javascript'}));
    return lib;
  });
  if(!pdfjsP)pdfjsP=from(PDFJS_LOCAL,'.js').catch(()=>from(PDFJS_CDN,'.mjs')).catch(e=>{pdfjsP=null;throw e;});
  return pdfjsP;
}
/* ---- PDF text mode helpers ----
   Many school PDFs carry a real text layer. We read it with PDF.js and rebuild paragraphs,
   so the book reads like a page of the site. Scans and files with broken old fonts stay as page images. */
/* web links stored in the PDF (for example on QR codes) can be pressed right on the page */
async function pdfLinks(page,div){
  if(div.querySelector('.pdf-link'))return;
  try{
    const vp=page.getViewport({scale:1});
    for(const x of await page.getAnnotations()){
      if(x.subtype!=='Link'||!/^https?:\/\//i.test(x.url||''))continue;
      const [x1,y1,x2,y2]=vp.convertToViewportRectangle(x.rect);const a=document.createElement('a');
      a.className='pdf-link';a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';a.title=new URL(x.url).hostname;a.setAttribute('aria-label',a.title);
      a.style.cssText=`left:${Math.min(x1,x2)/vp.width*100}%;top:${Math.min(y1,y2)/vp.height*100}%;width:${Math.abs(x2-x1)/vp.width*100}%;height:${Math.abs(y2-y1)/vp.height*100}%`;
      div.append(a);
    }
  }catch{}
}
async function pdfTextQuality(doc,b){
  const n=doc.numPages;const idx=[...new Set([Math.min(n,4),Math.max(1,Math.floor(n/2)),Math.max(1,n-2)])];
  let txt='';
  for(const k of idx){try{const tc=await (await doc.getPage(k)).getTextContent();txt+=tc.items.map(i=>i.str||'').join(' ')+' ';}catch{}}
  const letters=(txt.match(/\p{L}/gu)||[]).length;
  const cyr=(txt.match(/\p{Script=Cyrillic}/gu)||[]).length;
  const lat=(txt.match(/\p{Script=Latin}/gu)||[]).length;
  const words=txt.split(/\s+/).filter(w=>w.length>2);
  // old Kazakh fonts put digits/Latin letters inside Cyrillic words (кез1, Кер1мбай)
  const mixed=words.filter(w=>/[а-яё]/i.test(w)&&/[0-9a-z@\\|¦]/i.test(w)).length;
  const weird=(txt.match(/[^\s\p{L}\p{N}.,:;!?«»"“”'’()\-–—…*№%/]/gu)||[]).length;
  const script=cyr>=lat?'cyr':'lat';
  const good=letters>400&&(script==='cyr'?cyr/letters>.6:lat/letters>.75)&&mixed/Math.max(1,words.length)<.02&&weird/Math.max(1,letters)<.02;
  return {good,letters,cyr,lat,mixed,words:words.length};
}
function pdfReflow(tc,pageW){
  const lines=[];let cur=null,lastEnd=0;
  for(const it of tc.items){
    if(!('str' in it))continue;
    const x=it.transform[4],y=it.transform[5],h=Math.abs(it.transform[3])||it.height||10,w=it.width||0;
    if(!cur||Math.abs(y-cur.y)>h*.45){cur={y,x,h,text:''};lines.push(cur);lastEnd=x;}
    if(cur.text&&x-lastEnd>h*.18&&!/\s$/.test(cur.text)&&!/^\s/.test(it.str))cur.text+=' ';
    cur.text+=it.str;lastEnd=x+w;
    if(it.hasEOL)cur=null;
  }
  const L=lines.map(l=>({...l,text:l.text.replace(/\s+/g,' ').trim()})).filter(l=>l.text&&!/^[\d\s\-–—.]{1,7}$/.test(l.text));
  if(!L.length)return {paras:[],startsNew:true};
  const xs=L.map(l=>Math.round(l.x)).sort((a,b)=>a-b);const margin=xs[Math.floor(xs.length*.2)];
  const h=L.map(l=>l.h).sort((a,b)=>a-b)[Math.floor(L.length/2)]||10;
  const lens=L.map(l=>l.text.length).sort((a,b)=>a-b);const full=lens[Math.floor(lens.length*.8)]||60;
  const paras=[];let p=null;let startsNew=true;
  L.forEach((l,i)=>{
    const indent=l.x-margin;const prev=L[i-1];
    const dashOnly=/^[–—-]$/.test(l.text);
    const centered=indent>pageW*.18&&l.text.length<full*.7;
    const heading=centered&&(l.text===l.text.toUpperCase()&&/\p{L}/u.test(l.text)||/^(\d+|[IVXLC]+)[.)]?$/.test(l.text)||/^(глава|бөлім|тарау|chapter|часть)\b/i.test(l.text));
    let isNew=!p||heading||indent>h*.9||/^[–—]/.test(l.text)||(prev&&/[.!?…:»"”]$/.test(prev.text)&&prev.text.length<full*.82)||(p&&p.dash);
    if(i===0)startsNew=isNew&&(indent>h*.9||/^[–—]/.test(l.text)||heading);
    if(heading){paras.push({h:true,text:l.text});p=null;return;}
    if(dashOnly){p={text:'— ',dash:true};paras.push(p);return;}
    if(isNew&&!(p&&p.dash)){p={text:l.text};paras.push(p);return;}
    if(p.dash){p.text+=l.text;p.dash=false;return;}
    if(/[-­]$/.test(p.text)&&/^\p{Ll}/u.test(l.text))p.text=p.text.replace(/[-­]$/,'')+l.text;else p.text+=' '+l.text;
  });
  return {paras:paras.filter(x=>x.text.trim()&&x.text.trim()!=='—'),startsNew};
}
function pdfTextView(el,doc,b,body,input,startPage){
  const box=document.createElement('div');box.className='pdf-text';box.tabIndex=0;
  box.innerHTML=`<article class="ws-text pdf-article"></article>`;body.append(box);
  const art=box.firstChild;const font=Number(store.get(WS_FONT_KEY,19))||19;art.style.fontSize=font+'px';
  const n=doc.numPages;let next=1,busy=false,lastP=null,gen=0;
  const sentinel=document.createElement('div');sentinel.className='ws-more';sentinel.textContent=t('wsLoading');
  const markObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const k=Number(e.target.dataset.page);if(document.activeElement!==input)input.value=k;const pos=store.json(PDF_POS_KEY,{});pos[b.id]=k;store.setJson(PDF_POS_KEY,pos);touchHistory(b.id,{page:k,pages:n});}});},{root:box,rootMargin:'0px 0px -70% 0px'});
  async function addPage(){
    if(next>n){sentinel.remove();return false;}
    const my=gen;const k=next++;
    const page=await doc.getPage(k);const tc=await page.getTextContent();if(my!==gen)return false;
    const {paras,startsNew}=pdfReflow(tc,page.getViewport({scale:1}).width);
    const mark=document.createElement('span');mark.className='pg';mark.dataset.page=k;mark.textContent=k;
    const frag=document.createDocumentFragment();
    paras.forEach((p,i)=>{
      if(i===0&&!startsNew&&lastP&&!p.h){lastP.append(mark,' '+p.text);return;}
      const node=document.createElement(p.h?'h3':'p');if(i===0)node.append(mark);node.append(p.h?p.text:p.text);frag.append(node);if(!p.h)lastP=node;
    });
    if(!paras.length){const e=document.createElement('p');e.className='pg-empty';e.append(mark);frag.append(e);}
    art.insertBefore(frag,sentinel);markObs.observe(mark);
    return true;
  }
  async function fill(){if(busy)return;busy=true;try{for(let i=0;i<4;i++){if(!(await addPage()))break;if(sentinel.getBoundingClientRect().top>box.getBoundingClientRect().bottom+1500)break;}}finally{busy=false;}}
  const moreObs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))fill();},{root:box,rootMargin:'0px 0px 1500px 0px'});
  function goTo(k){
    gen++;k=Math.max(1,Math.min(n,k));art.innerHTML='';lastP=null;next=k;
    if(k>1){const top=document.createElement('button');top.type='button';top.className='text-btn pdf-from-start';top.textContent=t('pdfFromStart');top.addEventListener('click',()=>goTo(1));art.append(top);}
    art.append(sentinel);box.scrollTop=0;busy=false;fill();
  }
  moreObs.observe(sentinel);goTo(startPage||1);
  const prevClean=el.__pdfCleanup;el.__pdfCleanup=()=>{moreObs.disconnect();markObs.disconnect();prevClean?.();};
  return {box,goTo,font(d){const f=Math.max(14,Math.min(28,(parseFloat(art.style.fontSize)||19)+d));art.style.fontSize=f+'px';store.set(WS_FONT_KEY,String(f));}};
}

async function mountPdf(el,url,b){
  const lib=await Promise.race([loadPdfjs(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('pdfjs timeout')),12000))]);
  if(reader!==el)return true;
  // every book gets its own worker, so closing one book never breaks the next one
  const port=new Worker(pdfWorkerURL,{type:'module'});const pdfWorker=new lib.PDFWorker({port});
  el.__pdfWorker=()=>{try{pdfWorker.destroy();}catch{}try{port.terminate();}catch{}};
  const task=lib.getDocument({url,worker:pdfWorker,rangeChunkSize:1<<18,disableAutoFetch:true,disableStream:true,isEvalSupported:false});
  el.__pdfTask=task;
  const doc=await task.promise;if(reader!==el){doc.destroy();return true;}
  const n=doc.numPages;const p1=await doc.getPage(1);const v1=p1.getViewport({scale:1});
  const body=el.querySelector('.reader-body');
  const wrap=document.createElement('div');wrap.className='pdf-view';wrap.tabIndex=0;
  wrap.innerHTML=Array.from({length:n},(_,i)=>`<div class="pdf-page" data-n="${i+1}" style="aspect-ratio:${v1.width}/${v1.height}"><span class="pdf-num">${i+1}</span></div>`).join('');
  body.append(wrap);
  // toolbar: page counter + zoom
  const tools=el.querySelector('.reader-tools');
  const ctr=document.createElement('div');ctr.className='pdf-tools';
  ctr.innerHTML=`<button type="button" class="icon-btn" data-pdf="out" aria-label="−"><span class="ws-a">−</span></button><span class="pdf-count"><input type="number" min="1" max="${n}" value="1" aria-label="page"> / ${n}</span><button type="button" class="icon-btn" data-pdf="in" aria-label="+"><span class="ws-a">+</span></button>`;
  tools.prepend(ctr);
  let zoom=1;const dpr=Math.min(2,window.devicePixelRatio||1);
  const pages=[...wrap.children];const rendered=new Map();
  const setW=()=>wrap.style.setProperty('--pdf-w',Math.round(Math.min(wrap.clientWidth-24,880)*zoom)+'px');setW();
  async function render(div){
    const k=Number(div.dataset.n);if(rendered.has(k))return;
    const entry={canvas:null,task:null};rendered.set(k,entry);
    try{
      const page=await doc.getPage(k);if(reader!==el)return;
      const base=page.getViewport({scale:1});const cssW=div.clientWidth;const scale=cssW/base.width*dpr;
      const vp=page.getViewport({scale});const c=document.createElement('canvas');c.width=Math.floor(vp.width);c.height=Math.floor(vp.height);
      entry.canvas=c;entry.task=page.render({canvasContext:c.getContext('2d',{alpha:false}),viewport:vp});
      await entry.task.promise;if(rendered.get(k)!==entry)return;
      div.querySelector('canvas')?.remove();div.append(c);div.classList.add('is-ready');pdfLinks(page,div);
      if(!el.__pdfShown){el.__pdfShown=true;el.querySelector('[data-state]').hidden=true;}
    }catch(e){if(e?.name!=='RenderingCancelledException')rendered.delete(k);}
  }
  function drop(div){const k=Number(div.dataset.n);const e=rendered.get(k);if(!e)return;e.task?.cancel?.();div.querySelector('canvas')?.remove();div.classList.remove('is-ready');rendered.delete(k);}
  const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)render(e.target);else drop(e.target);}),{root:wrap,rootMargin:'120% 0px'});
  pages.forEach(p=>near.observe(p));
  const input=ctr.querySelector('input');let cur=1;
  const vis=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.35){cur=Number(e.target.dataset.n);if(document.activeElement!==input)input.value=cur;const pos=store.json(PDF_POS_KEY,{});pos[b.id]=cur;store.setJson(PDF_POS_KEY,pos);touchHistory(b.id,{page:cur,pages:n});}});},{root:wrap,threshold:[.35]});
  pages.forEach(p=>vis.observe(p));
  input.addEventListener('change',()=>{const k=Math.max(1,Math.min(n,Number(input.value)||1));if(el.__pdfMode?.()==='text'){el.__pdfText?.()?.goTo(k);return;}pages[k-1].scrollIntoView({block:'start'});});
  ctr.addEventListener('click',e=>{const z=e.target.closest('[data-pdf]');if(!z)return;if(el.__pdfMode?.()==='text'){el.__pdfText?.()?.font(z.dataset.pdf==='in'?1:-1);return;}const keep=cur;zoom=Math.max(.6,Math.min(2.4,zoom+(z.dataset.pdf==='in'?.2:-.2)));setW();[...rendered.keys()].forEach(k=>drop(pages[k-1]));pages[keep-1].scrollIntoView({block:'start'});});
  addEventListener('resize',setW,{passive:true});
  el.__pdfCleanup=()=>{near.disconnect();vis.disconnect();removeEventListener('resize',setW);doc.destroy().finally(()=>el.__pdfWorker?.());};
  const saved=store.json(PDF_POS_KEY,{})[b.id];if(saved>1&&saved<=n)requestAnimationFrame(()=>pages[saved-1].scrollIntoView({block:'start'}));
  setTimeout(()=>{if(reader===el&&!el.__pdfShown){el.querySelector('[data-state]').hidden=true;}},8000);
  /* ---- text mode: the PDF's own text, reflowed into paragraphs like a normal page of the site ---- */
  const MODE_KEY='kitaphana-pdf-mode';
  const quality=await pdfTextQuality(doc,b);if(reader!==el)return true;
  let mode=quality.good?(store.json(MODE_KEY,{})[b.id]||((META.pagesFirst||[]).includes(b.num)?'pages':'text')):'pages';
  const seg=document.createElement('div');seg.className='pdf-mode';seg.setAttribute('role','group');
  seg.innerHTML=`<button type="button" data-mode="text" ${quality.good?'':`disabled title="${esc(t('pdfNoText'))}"`}>${t('pdfText')}</button><button type="button" data-mode="pages">${t('pdfPages')}</button>`;
  tools.prepend(seg);
  let textView=null;
  const setMode=(m,keepPage)=>{
    mode=m;seg.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.mode===m)));
    wrap.hidden=m!=='pages';
    if(m==='text'){if(!textView)textView=pdfTextView(el,doc,b,body,input,keepPage||store.json(PDF_POS_KEY,{})[b.id]||1);textView.box.hidden=false;if(keepPage)textView.goTo(keepPage);}
    else{if(textView)textView.box.hidden=true;const k=keepPage||Number(input.value)||1;requestAnimationFrame(()=>pages[k-1]?.scrollIntoView({block:'start'}));}
    const prefs=store.json(MODE_KEY,{});prefs[b.id]=m;store.setJson(MODE_KEY,prefs);
    el.querySelector('[data-state]').hidden=true;
  };
  seg.addEventListener('click',e=>{const x=e.target.closest('[data-mode]');if(!x||x.disabled||x.dataset.mode===mode)return;setMode(x.dataset.mode,Number(input.value)||1);});
  el.__pdfMode=()=>mode;el.__pdfText=()=>textView;
  setMode(mode);
  if(mode==='text')return true;
  wrap.focus({preventScroll:true});
  return true;
}

/* ================================================================== ONLINE READER (Wikisource)
   Public-domain texts are fetched live from the Wikisource API (CORS allowed) and shown in our own reader.
   Content is sanitised: no scripts, styles, forms or inline handlers. */
const WS_HOST={en:'en.wikisource.org',ru:'ru.wikisource.org',mul:'wikisource.org'};
const WS_POS_KEY='kitaphana-ws-pos',WS_FONT_KEY='kitaphana-ws-font';
const wsCache=new Map();
const wsNS=/^(Category|Категория|Author|Автор|File|Файл|Image|Special|Служебная|Portal|Портал|Help|Справка|Wikisource|Викитека|Index|Индекс|Page|Страница|Template|Шаблон|Talk|Обсуждение|User|Участник|MediaWiki|Module|Модуль|Translation|Перевод)\s*:/i;
async function wsFetch(wiki,page){
  const key=wiki+'|'+page;if(wsCache.has(key))return wsCache.get(key);
  const host=WS_HOST[wiki];const c=new AbortController();const tm=setTimeout(()=>c.abort(),15000);
  try{
    let res;
    if(/^Category:/i.test(page)){
      const j=await fetch(`https://${host}/w/api.php?action=query&list=categorymembers&cmtitle=${encodeURIComponent(page)}&cmlimit=200&cmnamespace=0&format=json&origin=*`,{signal:c.signal}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
      const items=(j.query?.categorymembers||[]).map(m=>m.title).sort((a,b)=>a.localeCompare(b,'kk'));
      res={title:page.replace(/^Category:/i,''),html:`<ul class="ws-list">${items.map(x=>`<li><a href="/wiki/${encodeURIComponent(x.replace(/ /g,'_'))}">${esc(x)}</a></li>`).join('')}</ul>`};
    }else{
      const j=await fetch(`https://${host}/w/api.php?action=parse&page=${encodeURIComponent(page)}&prop=text|displaytitle&redirects=1&disableeditsection=1&disablelimitreport=1&format=json&origin=*`,{signal:c.signal}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
      if(j.error||!j.parse)throw new Error(j.error?.info||'parse');
      res={title:j.parse.title,html:j.parse.text['*']};
    }
    wsCache.set(key,res);return res;
  }finally{clearTimeout(tm);}
}
function wsClean(html){
  const doc=new DOMParser().parseFromString(`<div id="ws-root">${html}</div>`,'text/html');const root=doc.getElementById('ws-root');
  root.querySelectorAll('script,style,link,meta,iframe,object,embed,form,input,button,select,textarea,noscript,.mw-editsection,.ws-noexport,#headertemplate,.headertemplate,.wst-header,.noprint,.navbox,.metadata,.licenseContainer,.wst-license,.mw-empty-elt,.ws-pagenum,.pagenum,[role="navigation"],.printfooter,.catlinks').forEach(n=>n.remove());
  root.querySelectorAll('*').forEach(el=>{
    [...el.attributes].forEach(a=>{const n=a.name.toLowerCase();if(n.startsWith('on')||n==='style'&&/position\s*:\s*(fixed|absolute)/i.test(a.value)||n==='srcset')el.removeAttribute(a.name);});
    if(el.tagName==='A'){const h=el.getAttribute('href')||'';if(/^\s*javascript:/i.test(h)||el.classList.contains('new')){el.replaceWith(...el.childNodes);}}
    if(el.tagName==='IMG'){el.setAttribute('loading','lazy');const s=el.getAttribute('src')||'';if(s.startsWith('//'))el.setAttribute('src','https:'+s);}
  });
  return root;
}
const wsPageOf=href=>{if(!href||!href.startsWith('/wiki/'))return null;let p=href.slice(6).split('#')[0];try{p=decodeURIComponent(p);}catch{}p=p.replace(/_/g,' ');return wsNS.test(p)?null:p;};
let wsState=null;
function openWsReader(b,variant){
  if(!b||!(b.ws||b.wsRu))return;
  if(!variant)variant=document.documentElement.lang!=='en'&&b.wsRu?'ru':'orig';
  const v=(variant==='ru'&&b.wsRu)||(!b.ws&&b.wsRu)?b.wsRu:b.ws;const posKey=b.id+(v===b.wsRu?':ru':'');const other=v===b.wsRu?(b.ws?'orig':null):(b.wsRu?'ru':null);
  closeReader(true);readerReturn=document.activeElement;
  const el=document.createElement('div');el.className='reader ws-reader';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',b.title);
  el.innerHTML=`<div class="reader-bar"><div><b>${esc(b.title)}</b><small data-ws-sub>${esc(b.author)}</small></div>
    <div class="reader-tools">
      <button type="button" class="icon-btn" data-ws="back" aria-label="${esc(t('wsBack'))}" title="${esc(t('wsBack'))}">${icon('arrow-left')}</button>
      ${other?`<button type="button" class="btn btn-quiet ws-lang-btn" data-ws="lang" data-to="${other}">${t(other==='ru'?'wsToRu':'wsToOrig')}</button>`:''}
      <button type="button" class="btn btn-quiet ws-toc-btn" data-ws="toc">${icon('book')}<span>${t('wsToc')}</span></button>
      <button type="button" class="icon-btn" data-ws="smaller" aria-label="${esc(t('wsSmaller'))}" title="${esc(t('wsSmaller'))}"><span class="ws-a">A−</span></button>
      <button type="button" class="icon-btn" data-ws="bigger" aria-label="${esc(t('wsBigger'))}" title="${esc(t('wsBigger'))}"><span class="ws-a">A+</span></button>
      <a class="btn btn-quiet reader-card" href="#/book/${b.id}" data-close-reader>${icon('arrow-left')}<span>${t('toCard')}</span></a>
      <button type="button" class="icon-btn" data-close-reader aria-label="${t('close')}">${icon('close')}</button>
    </div></div>
    <div class="ws-body" tabindex="0"><article class="ws-text" lang="${v.wiki==='ru'?'ru':v.wiki==='en'?'en':'kk'}"></article>
      <nav class="ws-pager"><button type="button" class="btn btn-quiet" data-ws="prev">${icon('chev-left')}<span>${t('wsPrev')}</span></button><span class="ws-count" data-ws-count></span><button type="button" class="btn btn-primary" data-ws="next"><span>${t('wsNext')}</span>${icon('chev-right')}</button></nav>
    </div>
    <p class="reader-note">${t('wsSource')} <a href="https://${WS_HOST[v.wiki]}/wiki/${encodeURIComponent(v.page.replace(/ /g,'_'))}" target="_blank" rel="noopener noreferrer" data-ws-ext>${t('wsOpen')} ↗</a></p>`;
  document.body.append(el);reader=el;document.body.classList.add('no-scroll');
  requestAnimationFrame(()=>el.classList.add('is-open'));
  const art=$('.ws-text',el),body=$('.ws-body',el);
  const font=Number(store.get(WS_FONT_KEY,19))||19;art.style.fontSize=font+'px';
  touchHistory(b.id,{variant:variant==='ru'&&b.wsRu?'ru':'orig'});
  wsState={b,el,posKey,wiki:v.wiki,root:v.page,tocRoot:v.page,toc:[],page:null,history:[]};
  const pos=store.json(WS_POS_KEY,{});
  const start=async()=>{
    // read the main page first to build the table of contents, then jump to the saved chapter
    await wsLoad(v.page,{push:false});
    const saved=pos[posKey];if(saved&&saved!==v.page&&wsState&&wsState.el===el)await wsLoad(saved,{push:true});
  };
  start();
  el.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(a&&art.contains(a)){
      const p=a.dataset.wsPage||wsPageOf(a.getAttribute('href'));
      if(p){e.preventDefault();wsLoad(p,{push:true});return;}
      const h=a.getAttribute('href')||'';if(h.startsWith('#')){e.preventDefault();const tg=art.querySelector(`[id="${CSS.escape(decodeURIComponent(h.slice(1)))}"]`);tg?.scrollIntoView({behavior:'smooth'});return;}
      e.preventDefault();const url=h.startsWith('/')?`https://${WS_HOST[wsState.wiki]}${h}`:h;if(/^https?:/i.test(url))window.open(url,'_blank','noopener');return;
    }
    const btn=e.target.closest('[data-ws]');if(!btn)return;
    const act=btn.dataset.ws,st=wsState;if(!st)return;
    if(act==='toc')wsLoad(st.tocRoot,{push:true});
    else if(act==='back'){const prev=st.history.pop();if(prev)wsLoad(prev,{push:false});}
    else if(act==='prev'||act==='next'){const i=st.toc.indexOf(st.page);const j=act==='next'?(i<0?0:i+1):i-1;if(st.toc[j])wsLoad(st.toc[j],{push:true});}
    else if(act==='smaller'||act==='bigger'){const f=Math.max(14,Math.min(28,(parseFloat(art.style.fontSize)||19)+(act==='bigger'?1:-1)));art.style.fontSize=f+'px';store.set(WS_FONT_KEY,String(f));}
    else if(act==='retry')wsLoad(st.page||st.root,{push:false});
    else if(act==='lang'){const bb=st.b;closeReader(true);openWsReader(bb,btn.dataset.to==='ru'?'ru':'orig');}
  });
  $('[data-close-reader]',el).focus();
}
/* very long Wikisource pages (a whole volume can be 700 000 characters) are added in portions while
   the reader scrolls, so the browser never has to lay out the whole volume at once */
function wsAppendProgressive(art,root,body,st){
  st.moreObs?.disconnect();
  // flatten single wrapper divs so we can split by paragraphs
  let src=root;for(let d=0;d<8;d++){const tl=src.textContent.length;let big=null;for(const c of src.children){const l=c.textContent.length;if(l>tl*.8){big=c;break;}}if(!big||big.children.length<2&&!big.firstElementChild)break;if(src.childElementCount>40)break;src=big;}
  if(src!==root){// keep the text that sits outside the big block (title notes etc.)
    const head=document.createDocumentFragment();let n=root.firstChild;while(n&&!n.contains(src)){const nx=n.nextSibling;head.append(n);n=nx;}art.append(head);}
  const nodes=[...src.childNodes];
  const total=nodes.reduce((n,x)=>n+(x.textContent||'').length,0);
  if(total<60000){art.append(...nodes);return;}
  let i=0;const sentinel=document.createElement('div');sentinel.className='ws-more';sentinel.textContent=t('wsLoading');
  const addChunk=()=>{let chars=0;const frag=document.createDocumentFragment();while(i<nodes.length&&chars<25000){chars+=(nodes[i].textContent||'').length;frag.append(nodes[i++]);}art.insertBefore(frag,sentinel);if(i>=nodes.length){st.moreObs?.disconnect();sentinel.remove();}};
  art.append(sentinel);addChunk();
  st.moreObs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))requestAnimationFrame(addChunk);},{root:body,rootMargin:'0px 0px 1200px 0px'});
  st.moreObs.observe(sentinel);
}

async function wsLoad(page,{push}){
  const st=wsState;if(!st)return;const {el}=st;const art=$('.ws-text',el),body=$('.ws-body',el);
  if(push&&st.page&&st.page!==page)st.history.push(st.page);
  el.classList.add('is-loading');art.setAttribute('aria-busy','true');
  if(!art.childElementCount)art.innerHTML=`<p class="ws-state">${t('wsLoading')}</p>`;
  try{
    const res=await wsFetch(st.wiki,page);if(wsState!==st)return;
    const root=wsClean(res.html);
    // a page whose links point to its own subpages is a table of contents
    const subs=[...root.querySelectorAll('a[href^="/wiki/"]')].map(a=>wsPageOf(a.getAttribute('href'))).filter(p=>p&&p.startsWith(res.title+'/'));
    const uniq=[...new Set(subs)];
    if(uniq.length>=2&&(page===st.tocRoot||!st.toc.includes(page))){st.toc=uniq;st.tocRoot=res.title;}
    st.page=res.title;
    art.innerHTML=`<h1 class="ws-title">${esc(res.title===st.root?st.b.title:res.title.split('/').slice(-1)[0])}</h1>`;wsAppendProgressive(art,root,body,st);
    if(!art.textContent.trim()||art.textContent.trim().length<20)throw new Error('empty');
    const i=st.toc.indexOf(st.page);
    $('[data-ws="prev"]',el).disabled=!(i>0);$('[data-ws="next"]',el).disabled=!(st.toc.length&&i<st.toc.length-1);
    $('[data-ws-count]',el).textContent=st.toc.length?(i>=0?`${i+1} / ${st.toc.length}`:tf('wsChapters',st.toc.length)):'';
    $('[data-ws="back"]',el).disabled=!st.history.length;
    $('[data-ws-sub]',el).textContent=st.page===st.root?st.b.author:st.page.replace(st.root+'/','');
    $('[data-ws-ext]',el).href=`https://${WS_HOST[st.wiki]}/wiki/${encodeURIComponent(st.page.replace(/ /g,'_'))}`;
    body.scrollTop=0;
    const pos=store.json(WS_POS_KEY,{});pos[st.posKey]=st.page;store.setJson(WS_POS_KEY,pos);const hi=st.toc.indexOf(st.page);touchHistory(st.b.id,{chapter:st.page===st.root?'':st.page.replace(st.root+'/',''),idx:hi>=0?hi+1:0,total:st.toc.length,variant:st.posKey.endsWith(':ru')?'ru':'orig'});
  }catch(err){
    if(wsState!==st)return;
    art.innerHTML=`<div class="ws-state is-error">${icon('alert','i state-icon')}<p>${t('wsError')}</p><div class="empty-actions"><button type="button" class="btn btn-primary" data-ws="retry">${t('wsRetry')}</button><a class="btn btn-quiet" href="${esc(st.b.url)}" target="_blank" rel="noopener noreferrer">${t('openSource')} ↗</a><a class="btn btn-quiet" href="#/book/${st.b.id}" data-close-reader>${t('toCard')}</a></div></div>`;
    st.page=page;
  }finally{el.classList.remove('is-loading');art.removeAttribute('aria-busy');}
}

/* ================================================================== EMBEDDED SOURCE (OQU e-textbooks)
   The OQU portal allows being shown inside other sites, so it opens in the reader frame. */
function openEmbedReader(b){
  if(!b||!b.url)return;closeReader(true);readerReturn=document.activeElement;
  const el=document.createElement('div');el.className='reader';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',b.title);
  el.innerHTML=`<div class="reader-bar"><div><b>${esc(b.title)}</b><small>${esc(b.source)}</small></div>
    <div class="reader-tools"><a class="btn btn-quiet reader-card" href="#/book/${b.id}" data-close-reader>${icon('arrow-left')}<span>${t('toCard')}</span></a><button type="button" class="icon-btn" data-close-reader aria-label="${t('close')}">${icon('close')}</button></div></div>
    <div class="reader-body"><div class="reader-state" data-state><p>${t('readerLoading')}</p></div></div>
    <p class="reader-note">${esc(b.source)} · <a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${t('openSource')} ↗</a></p>`;
  document.body.append(el);reader=el;document.body.classList.add('no-scroll');requestAnimationFrame(()=>el.classList.add('is-open'));
  const fr=document.createElement('iframe');fr.title=b.title;fr.setAttribute('referrerpolicy','no-referrer');
  fr.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox');
  fr.addEventListener('load',()=>{if(reader!==el)return;el.querySelector('[data-state]').hidden=true;fr.classList.add('is-ready');},{once:true});
  fr.src=b.url;el.querySelector('.reader-body').append(fr);
  setTimeout(()=>{if(reader===el&&!fr.classList.contains('is-ready')){el.querySelector('[data-state]').innerHTML=`${icon('alert','i state-icon')}<p>${t('readerFail')}</p><div class="empty-actions"><a class="btn btn-primary" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${t('openSource')} ↗</a><a class="btn btn-quiet" href="#/book/${b.id}" data-close-reader>${t('toCard')}</a></div>`;}},20000);
  el.querySelector('button[data-close-reader]').focus();
}

/* ================================================================== SEARCH OVERLAY */
const layer=$('#searchLayer'),gInput=$('#globalSearch'),gBody=$('#searchBody');
let searchSel=0,searchReturn=null;
function openSearch(prefill=''){searchReturn=document.activeElement;layer.hidden=false;document.body.classList.add('no-scroll');gInput.value=prefill;renderSearch();requestAnimationFrame(()=>{layer.classList.add('is-open');gInput.focus();});}
/* the page scrolls again only when no reader, dialog or search is still open */
function unlockScroll(){if(reader||authEl||wallEl||avEl||layer.classList.contains('is-open'))return;document.body.classList.remove('no-scroll');}
function closeSearch(){if(layer.hidden)return;layer.classList.remove('is-open');unlockScroll();setTimeout(()=>{if(!layer.classList.contains('is-open'))layer.hidden=true;},reduced.matches?0:180);searchReturn?.focus?.();}
const searchRow=(b,i)=>`<li><a href="#/book/${b.id}" data-book="${b.id}" data-idx="${i}" class="sr">${coverHTML(b,{size:'is-xxs'})}<span class="sr-text"><b>${esc(b.title)}</b><small>${esc(b.author||subName(b.group))}</small></span>${statusHTML(b)}</a></li>`;
function renderSearch(){
  const q=gInput.value.trim();searchSel=0;
  if(!q){
    const tries=['Абай','Әуезов','Алхимик','Икигай','Sherlock'];const popular=(META.trending||[]).slice(0,5).map(byNum).filter(Boolean);
    gBody.innerHTML=`<p class="search-label">${t('searchTry')}</p><div class="chips">${tries.map(x=>`<button type="button" class="chip" data-try="${esc(x)}">${esc(x)}</button>`).join('')}</div><p class="search-label">${t('trendingTitle')}</p><ul class="search-results">${popular.map(searchRow).join('')}</ul><p class="search-hint">${t('searchHint')}</p>`;
  }else{
    const res=searchItems(q);
    gBody.innerHTML=res.length?`<ul class="search-results">${res.slice(0,7).map(searchRow).join('')}</ul><a class="search-all" href="#/catalog?q=${encodeURIComponent(q)}">${esc(tf('searchAll',res.length))}${icon('arrow')}</a>`:`<p class="search-empty">${t('searchEmpty')}</p>`;
  }
  markSel();
}
function markSel(){const rows=$$('.sr',gBody);rows.forEach((r,i)=>r.classList.toggle('is-sel',i===searchSel));rows[searchSel]?.scrollIntoView({block:'nearest'});}
gInput.addEventListener('input',renderSearch);
gInput.addEventListener('keydown',e=>{
  const rows=$$('.sr',gBody);
  if(e.key==='ArrowDown'){e.preventDefault();searchSel=Math.min(rows.length-1,searchSel+1);markSel();}
  else if(e.key==='ArrowUp'){e.preventDefault();searchSel=Math.max(0,searchSel-1);markSel();}
  else if(e.key==='Enter'){e.preventDefault();const r=rows[searchSel];if(r){closeSearch();location.hash=r.getAttribute('href');}else if(gInput.value.trim()){closeSearch();location.hash='#/catalog?q='+encodeURIComponent(gInput.value.trim());}}
});
gBody.addEventListener('click',e=>{const tr=e.target.closest('[data-try]');if(tr){gInput.value=tr.dataset.try;renderSearch();gInput.focus();return;}if(e.target.closest('a'))closeSearch();});
gBody.addEventListener('mousemove',e=>{const r=e.target.closest('.sr');if(r&&Number(r.dataset.idx)!==searchSel){searchSel=Number(r.dataset.idx);markSel();}});
document.addEventListener('click',e=>{if(e.target.closest('[data-open-search]')){e.preventDefault();openSearch();}if(e.target.closest('[data-close-search]'))closeSearch();});
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();layer.hidden?openSearch():closeSearch();return;}
  if(e.key==='Escape'){if(reader){closeReader();return;}if(!layer.hidden){closeSearch();return;}if(nav.classList.contains('is-open'))toggleMenu(false);}
  if(e.key==='/'&&layer.hidden&&!reader&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openSearch();}
  if(e.key==='Tab'&&(!layer.hidden||reader)){const root=reader||layer;const f=$$('input,button:not([disabled]),a[href],select,iframe',root).filter(x=>x.offsetParent||x.tagName==='IFRAME');if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
});

/* ================================================================== header, menu, toast */
const nav=$('#mainNav');
function toggleMenu(open){nav.classList.toggle('is-open',open);$('#menuToggle').setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);}
$('#menuToggle').addEventListener('click',()=>toggleMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))toggleMenu(false);});
addEventListener('scroll',()=>{$('#siteHeader').classList.toggle('is-scrolled',scrollY>8);},{passive:true});
let toastT;function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('is-show');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('is-show'),3200);}
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
document.addEventListener('click',e=>{if(e.target.closest('[data-to-top]')){e.preventDefault();if(currentRoute.name!=='home'||currentRoute.anchor)location.hash='#/';scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'});}});
$$('#gradeTabs [role=tab]').forEach(b=>b.addEventListener('click',()=>{if(currentGrade===b.dataset.grade)return;currentGrade=b.dataset.grade;renderProgram(true);}));
$('#gradeTabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const tabs=$$('[role=tab]',e.currentTarget);let i=tabs.findIndex(x=>x.dataset.grade===currentGrade);i=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[i].focus();tabs[i].click();});
$$('[data-shelf]').forEach(b=>b.addEventListener('click',()=>{const s=$('#trendingShelf');s.scrollBy({left:(b.dataset.shelf==='next'?1:-1)*s.clientWidth*.8,behavior:reduced.matches?'auto':'smooth'});}));

/* ================================================================== ACCOUNTS (Supabase Auth + one row of reading state per user)
   Reading and browsing never need an account. Saving actions suggest signing in, so progress follows the reader
   to any device. Without supabase-config.js filled in, everything keeps working on this device only. */
const SB_CFG=window.SUPABASE_CONFIG||{};
const SYNC_KEYS=['kitaphana-favorites','kitaphana-ratings','kitaphana-history','kitaphana-pdf-pos','kitaphana-ws-pos','kitaphana-marathon','kitaphana-pdf-mode'];
const USERNAME_RE=/^[A-Za-z0-9_.А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]{3,20}$/;
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('script'));document.head.append(s);});}
function mergeState(local,server){
  const out={...local};const L=k=>local[k],S=k=>server[k];
  out['kitaphana-favorites']=[...new Set([...(L('kitaphana-favorites')||[]),...(S('kitaphana-favorites')||[])])];
  out['kitaphana-ratings']={...(S('kitaphana-ratings')||{}),...(L('kitaphana-ratings')||{})};
  const lh=L('kitaphana-history')||{},sh=S('kitaphana-history')||{},hist={...lh};
  Object.entries(sh).forEach(([id,e])=>{if(!hist[id]||(e.at||0)>(hist[id].at||0))hist[id]=e;});out['kitaphana-history']=hist;
  const newer=id=>(sh[id]?.at||0)>(lh[id]?.at||0);
  ['kitaphana-pdf-pos','kitaphana-ws-pos'].forEach(k=>{const l=L(k)||{},s=S(k)||{},m={...s,...l};Object.keys(s).forEach(key=>{if(newer(key.split(':')[0]))m[key]=s[key];});out[k]=m;});
  const lm=L('kitaphana-marathon')||{days:[],minutes:{}},sm=S('kitaphana-marathon')||{days:[],minutes:{}};
  const minutes={...sm.minutes};Object.entries(lm.minutes||{}).forEach(([d,v])=>{minutes[d]=Math.max(v,minutes[d]||0);});
  out['kitaphana-marathon']={days:[...new Set([...(lm.days||[]),...(sm.days||[])])].sort(),minutes};
  out['kitaphana-pdf-mode']={...(S('kitaphana-pdf-mode')||{}),...(L('kitaphana-pdf-mode')||{})};
  return out;
}
const Account={sb:null,user:null,profile:null,asked:false,applying:false,pushT:0,syncing:false,
  configured(){return !!(SB_CFG.url&&SB_CFG.anonKey);},
  locked(){return this.configured()&&!this.user;},
  async init(){
    renderAccountBtn();if(!this.configured())return;
    try{if(!window.supabase?.createClient)await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js');}catch{console.warn('Supabase SDK not loaded');return;}
    this.sb=window.supabase.createClient(SB_CFG.url,SB_CFG.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    this.sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY'){openAuth('newpass');}setTimeout(()=>this.setUser(s?.user||null),0);});
    Lib.load();
    const {data}=await this.sb.auth.getSession();await this.setUser(data.session?.user||null);
  },
  async setUser(u){
    const was=this.user?.id;this.user=u;
    if(u&&u.id!==was){await this.loadProfile();await this.pull();}
    if(!u)this.profile=null;
    if((u?.id||null)!==(was||null))Lib.load();
    renderAccountBtn();try{renderAboutTree();}catch{}if(currentRoute.name==='profile')renderProfile();if(currentRoute.name==='admin')renderAdmin(currentRoute.arg,currentRoute.params);if(currentRoute.name==='teacher')renderTeacher(currentRoute.arg,currentRoute.params);
  },
  async loadProfile(){
    const q=cols=>this.sb.from('profiles').select(cols).eq('id',this.user.id).maybeSingle();
    let r=await q('username,role,avatar_url');if(r.error)r=await q('username,role');
    this.profile=r.data||{username:this.user.user_metadata?.username||''};
  },
  localData(){const o={};SYNC_KEYS.forEach(k=>{const v=store.json(k,null);if(v!=null)o[k]=v;});return o;},
  async pull(){
    this.syncing=true;renderAccountBtn();
    try{const {data,error}=await this.sb.from('user_state').select('data').eq('user_id',this.user.id).maybeSingle();if(error)throw error;
      const merged=mergeState(this.localData(),data?.data||{});this.applying=true;Object.entries(merged).forEach(([k,v])=>store.setJson(k,v));this.applying=false;
      await this.push();refreshAfterSync();}
    catch(e){console.warn('sync',e);}finally{this.syncing=false;renderAccountBtn();}
  },
  dirty(){if(!this.user||this.applying)return;clearTimeout(this.pushT);this.pushT=setTimeout(()=>this.push(),1500);},
  async push(){if(!this.user)return;const {error}=await this.sb.from('user_state').upsert({user_id:this.user.id,data:this.localData(),updated_at:new Date().toISOString()});if(error)console.warn('push',error);},
  maybeAsk(reason){if(this.user||this.asked||!this.configured())return;this.asked=true;openAuth('signup',reason);}
};
function askAccount(reason){try{Account.maybeAsk(reason);}catch{}}
{const set=store.setJson;store.setJson=(k,v)=>{if(SYNC_KEYS.includes(k)&&Account.locked()&&!Account.applying)return;set(k,v);if(SYNC_KEYS.includes(k))Account.dirty();};}
/* with sign-in configured, saving actions only work for signed-in readers */
function requireAccount(reason){try{if(!Account.locked())return true;openAuth('signup',reason);return false;}catch{return true;}}
function refreshAfterSync(){updateFavUI();renderContinue();renderMarathonStats();if(currentRoute.name==='book')renderBook(currentRoute.arg);}
function renderAccountBtn(){
  document.body.classList.toggle('is-librarian',isLibrarian());document.body.classList.toggle('is-teacher',isTeacher());
  $$('.nav-admin').forEach(x=>{const lib=isLibrarian();x.textContent=lib?a('panel'):c('panel');x.setAttribute('href',lib?'#/admin':'#/teacher');x.dataset.nav=lib?'admin':'teacher';});
  const b=$('#acctBtn');if(!b)return;const u=Account.user;
  b.classList.toggle('is-in',!!u);b.classList.toggle('is-sync',Account.syncing);
  b.classList.toggle('has-avatar',!!(u&&Account.profile?.avatar_url));
  b.innerHTML=u?`<span class="acct-initial">${avatarInner('acct-avatar')}</span>`:icon('user');
  b.setAttribute('aria-label',u?`${t('acctProfile')}: ${Account.profile?.username||''}`:t('acctSignIn'));
}
$('#acctBtn')?.addEventListener('click',()=>{if(Account.user)location.hash='#/profile';else openAuth(Account.configured()?'login':'info');});

/* ---------- sign in / sign up dialog ---------- */
let authEl=null;
function closeAuth(){if(!authEl)return;const el=authEl;authEl=null;el.classList.remove('is-open');setTimeout(()=>el.remove(),200);unlockScroll();}
/* «Панель библиотекаря» in the sign-in window.
   The librarian code is the password of the school's librarian account in Supabase (STAFF_EMAIL, password = STAFF_PREFIX + code).
   The Supabase SERVER checks it, and its rules (RLS) give student lists, loans, the diary and all panel changes only to
   accounts with role = 'librarian'. Nothing secret is stored in the site code: no code, no hash.
   */
const STAFF_EMAIL='librarian@qytaphana69.invalid',STAFF_PREFIX='qytaphana69-';
async function staffSignIn(code){

  if(!Account.sb)return {ok:false,msg:t('acctNotReady')};
  if(!/^\d{4,12}$/.test(code))return {ok:false,msg:a('staffWrong')};
  const {error}=await Account.sb.auth.signInWithPassword({email:STAFF_EMAIL,password:STAFF_PREFIX+code});
  if(error){const m=String(error.message||error);return {ok:false,msg:/Invalid login/i.test(m)?a('staffWrong'):/rate limit/i.test(m)?t('acctTooMany'):/Failed to fetch|NetworkError|Load failed/i.test(m)?t('acctNetwork'):m};}
  return {ok:true};
}
const isStaffAccount=()=>!!(Account.user&&String(Account.user.email||'').toLowerCase()===STAFF_EMAIL);
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-open-staff]')){e.preventDefault();openAuth('staff');}
  if(e.target.closest('[data-staff-exit]')){e.preventDefault();

    if(isStaffAccount()&&Account.sb){try{await Account.push?.();}catch{}await Account.sb.auth.signOut();}
    location.hash='#/';}
});
function openAuth(mode,reason){
  closeAuth();
  const el=document.createElement('div');el.className='auth-layer';
  el.innerHTML=`<div class="auth-backdrop" data-auth-close></div><div class="auth-panel" role="dialog" aria-modal="true" aria-labelledby="authTitle">
    <button type="button" class="icon-btn auth-x" data-auth-close aria-label="${t('close')}">${icon('close')}</button>
    <img class="auth-emblem" src="assets/emblem-69.jpg" alt="">
    <h2 id="authTitle"></h2><p class="auth-reason"></p>
    <div class="auth-tabs" role="tablist"><button type="button" role="tab" data-tab="login">${t('acctLogin')}</button><button type="button" role="tab" data-tab="signup">${t('acctSignup')}</button></div>
    <form class="auth-form" novalidate></form>
    <p class="auth-msg" role="status" aria-live="polite"></p>
    <button type="button" class="text-btn auth-later" data-auth-close>${t('acctLater')}</button>
    <p class="fine-print auth-privacy">${t('acctPrivacy')}</p>
    <div class="auth-staff"><span>${esc(a('staff'))}</span><button type="button" class="btn btn-quiet btn-sm" data-staff>${icon('sliders')}<span>${esc(a('staffBtn'))}</span></button></div></div>`;
  document.body.append(el);authEl=el;document.body.classList.add('no-scroll');requestAnimationFrame(()=>el.classList.add('is-open'));
  el.addEventListener('click',e=>{if(e.target.closest('[data-auth-close]'))closeAuth();const tb=e.target.closest('[data-tab]');if(tb)draw(tb.dataset.tab);if(e.target.closest('[data-staff]'))draw('staff');if(e.target.closest('[data-staff-back]'))draw('login');});
  const form=$('.auth-form',el),msg=$('.auth-msg',el),title=$('#authTitle',el);
  const say=(m,ok)=>{msg.textContent=m||'';msg.classList.toggle('is-ok',!!ok);};
  const field=(name,type,label,auto,extra='')=>`<label class="auth-field"><span>${label}</span><input name="${name}" type="${type}" autocomplete="${auto}" required ${extra}></label>`;
  function draw(m){
    mode=m;say('');$('.auth-reason',el).textContent=reason||'';$('.auth-reason',el).hidden=!reason;
    $$('.auth-tabs [data-tab]',el).forEach(x=>x.setAttribute('aria-selected',String(x.dataset.tab===m)));
    $('.auth-tabs',el).hidden=!(m==='login'||m==='signup');
    $('.auth-staff',el).hidden=m==='staff';
    if(m==='staff'){title.textContent=a('staffBtn');form.innerHTML=`<p class="auth-info">${esc(a('staffLead'))}</p>${field('code','password',a('staffCode'),'off','inputmode="numeric" maxlength="12" class="auth-code"')}<button class="btn btn-primary" type="submit">${icon('sliders')}<span>${esc(a('staffEnter'))}</span></button><button type="button" class="text-btn" data-staff-back>${esc(a('staffBack'))}</button>`;form.querySelector('input')?.focus();return;}
    if(m==='info'){title.textContent=t('acctInfoTitle');form.innerHTML=`<p class="auth-info">${t('acctInfo')}</p>`;return;}
    if(m==='login'){title.textContent=t('acctLoginTitle');form.innerHTML=field('email','email',t('acctEmail'),'email')+field('password','password',t('acctPassword'),'current-password')+`<button class="btn btn-primary" type="submit">${t('acctLogin')}</button><button type="button" class="text-btn auth-forgot">${t('acctForgot')}</button>`;}
    if(m==='signup'){title.textContent=t('acctSignupTitle');form.innerHTML=field('username','text',t('acctUsername'),'username','minlength="3" maxlength="20"')+`<small class="auth-hint">${t('acctUsernameHint')}</small>`+field('email','email',t('acctEmail'),'email')+field('password','password',t('acctPassword'),'new-password','minlength="8"')+`<small class="auth-hint">${t('acctPasswordHint')}</small><label class="auth-check"><input type="checkbox" name="consent" required><span>${t('acctConsent')}</span></label><button class="btn btn-primary" type="submit">${t('acctSignup')}</button>`;}
    if(m==='forgot'){title.textContent=t('acctForgotTitle');form.innerHTML=field('email','email',t('acctEmail'),'email')+`<button class="btn btn-primary" type="submit">${t('acctSendLink')}</button>`;}
    if(m==='newpass'){title.textContent=t('acctNewPassTitle');form.innerHTML=field('password','password',t('acctNewPass'),'new-password','minlength="8"')+`<button class="btn btn-primary" type="submit">${t('acctSave')}</button>`;}
    $('.auth-forgot',form)?.addEventListener('click',()=>draw('forgot'));
    form.querySelector('input')?.focus();
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(mode==='staff'){const code=String(new FormData(form).get('code')||'').trim();const sb=$('button[type=submit]',form);sb.disabled=true;say(t('acctWait'),true);
      const r=await staffSignIn(code);sb.disabled=false;
      if(r.ok){say('',true);closeAuth();location.hash='#/admin/loans';}else{say(r.msg);$('input',form).value='';$('input',form).focus();}return;}
    if(!Account.sb){say(t('acctNotReady'));return;}
    const f=Object.fromEntries(new FormData(form));const btn=$('button[type=submit]',form);btn.disabled=true;say(t('acctWait'),true);
    try{
      if(mode==='login'){const {error}=await Account.sb.auth.signInWithPassword({email:f.email.trim(),password:f.password});if(error)throw error;say(t('acctWelcome'),true);setTimeout(closeAuth,700);}
      if(mode==='signup'){
        const name=(f.username||'').trim();
        if(!USERNAME_RE.test(name))throw new Error(t('acctBadUsername'));
        if((f.password||'').length<8)throw new Error(t('acctPasswordHint'));
        if(!f.consent)throw new Error(t('acctNeedConsent'));
        const {data:free,error:e1}=await Account.sb.rpc('username_available',{name});if(e1)throw e1;if(!free)throw new Error(t('acctTaken'));
        const {data,error}=await Account.sb.auth.signUp({email:f.email.trim(),password:f.password,options:{data:{username:name},emailRedirectTo:location.origin+location.pathname}});
        if(error)throw error;
        if(data.session){say(t('acctWelcome'),true);setTimeout(closeAuth,700);}else say(t('acctCheckMail'),true);
      }
      if(mode==='forgot'){const {error}=await Account.sb.auth.resetPasswordForEmail(f.email.trim(),{redirectTo:location.origin+location.pathname});if(error)throw error;say(t('acctLinkSent'),true);}
      if(mode==='newpass'){const {error}=await Account.sb.auth.updateUser({password:f.password});if(error)throw error;say(t('acctSaved'),true);setTimeout(closeAuth,900);}
    }catch(err){
      const m=String(err?.message||err);
      say(/Invalid login/i.test(m)?t('acctWrong'):/already registered|already been registered/i.test(m)?t('acctEmailUsed'):/Database error saving new user/i.test(m)?t('acctTaken'):/Email not confirmed/i.test(m)?t('acctConfirmFirst'):/rate limit/i.test(m)?t('acctTooMany'):/Failed to fetch|NetworkError|Load failed/i.test(m)?t('acctNetwork'):m);
    }finally{btn.disabled=false;}
  });
  draw(mode||'login');
}

/* ---------- profile page ---------- */
function renderProfile(){
  const view=$('#view-profile');const u=Account.user;
  if(!u){view.innerHTML=`<div class="wrap page"><h1 class="page-title">${t('acctProfile')}</h1><p class="page-lead">${t(Account.configured()?'acctProfileOut':'acctInfo')}</p>${Account.configured()?`<div class="empty-actions" style="justify-content:flex-start"><button type="button" class="btn btn-primary" data-open-auth="login">${t('acctLogin')}</button><button type="button" class="btn btn-quiet" data-open-auth="signup">${t('acctSignup')}</button></div>`:''}</div>`;}
  else{
    const hist=Object.keys(store.json('kitaphana-history',{})).length,fav=favs().length,days=(store.json('kitaphana-marathon',{days:[]}).days||[]).length;
    view.innerHTML=`<div class="wrap page profile">
      <div class="prof-head">
        <div class="prof-avatar-wrap"><button type="button" class="prof-avatar" id="avatarView" aria-label="${esc(avx(Account.profile?.avatar_url?'view':'edit'))}">${avatarInner('prof-avatar-img')}</button><button type="button" class="prof-avatar-edit" id="avatarEdit" aria-label="${esc(avx('edit'))}" title="${esc(avx('edit'))}">${icon('image')}</button></div>
        <div><h1 class="page-title">${esc(Account.profile?.username||'')}</h1><p class="page-lead">${esc(u.email||'')}</p></div></div>
      <dl class="prof-stats"><div><dt>${hist}</dt><dd>${t('acctStatBooks')}</dd></div><div><dt>${fav}</dt><dd>${t('favTitle')}</dd></div><div><dt>${days}</dt><dd>${t('msDays')}</dd></div></dl>
      <p class="prof-sync">${icon('check')}<span>${t('acctSynced')}</span></p>
      <div class="empty-actions" style="justify-content:flex-start">${isLibrarian()?`<a class="btn btn-primary" href="#/admin">${icon('sliders')}<span>${a('title')}</span></a>`:''}${isTeacher()?`<a class="btn ${isLibrarian()?'btn-quiet':'btn-primary'}" href="#/teacher">${icon('stack')}<span>${c('panel')}</span></a>`:''}<a class="btn ${isTeacher()?'btn-quiet':'btn-primary'}" href="#/">${t('contTitle')}</a><a class="btn btn-quiet" href="#/favorites">${t('favTitle')}</a><button type="button" class="btn btn-quiet" id="signOut">${t('acctSignOut')}</button></div>
      <p class="fine-print">${t('acctDeleteNote')}</p></div>`;
    $('#signOut').addEventListener('click',async()=>{await Account.push();await Account.sb.auth.signOut();toast(t('acctBye'));location.hash='#/';});
    // tap the picture to look at it; the yellow badge opens the chooser
    $('#avatarView',view).addEventListener('click',viewAvatar);
    $('#avatarEdit',view).addEventListener('click',openAvatarPicker);
  }
  document.title=`${t('acctProfile')} — qytaphana69`;
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-open-auth]');if(a)openAuth(a.dataset.openAuth);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&authEl)closeAuth();});

/* ================================================================== LIBRARIAN PANEL (#/admin)
   Real protection is on the server (Supabase Row Level Security, supabase/schema.sql §5):
   only accounts with profiles.role = 'librarian' can write. This code only hides the buttons. */
const ADM={
ru:{title:'Панель библиотекаря',staff:'Для сотрудников:',tabPosts:'Выложить',secTitle:'Описание и материалы раздела',secDesc:'Описание раздела (видят все)',secMedia:'Видео и фото раздела — снимите галочку, чтобы скрыть с сайта',secSave:'Сохранить раздел',secSaved:'Раздел сохранён',postsLead:'Записи в разделах «О библиотеке». Выберите раздел и напишите новость — она сразу появится на сайте в этом разделе.',postAdd:'Новая запись',postEdit:'Изменить запись',postTitle:'Заголовок',postText:'Текст',postImage:'Фото — можно выбрать несколько (до 8, каждое до 5 МБ)',postVideo:'Видео файлом (MP4 с телефона или компьютера, до 50 МБ)',postDoc:'Документ PDF (план, положение, гайд — до 50 МБ)',postFiles:'Файлы: фото, видео, PDF, Word, презентации — можно сразу несколько. Сайт сам разберёт, что есть что.',postFilesNote:'Фото — до 5 МБ, видео и документы — до 50 МБ.',postNow:'Уже прикреплено:',postDropDoc:'Убрать документ',postVideoLink:'или ссылка на видео (YouTube или Instagram)',postDropVideo:'Убрать видео',postMedia:n=>`Фото: ${n}`,badVideoLink:'Ссылка на видео должна быть с YouTube или Instagram.',postLink:'Ссылка (необязательно)',postDate:'Дата',postShow:'Показать на сайте',postsEmpty:'В этом разделе пока нет записей.',postDelAsk:'Удалить запись «%s»?',postsFail:'Разделы ещё не подключены: в Supabase нужно запустить supabase/schema.sql (раздел 12).',postSaved:'Запись сохранена',postHidden:'Скрыта',tabIdeas:'Предложения',ideasLead:'Что читатели предлагают через форму «Предложи книгу или идею» на главной странице.',ideasEmpty:'Предложений пока нет.',ideaDone:'Сделано',ideaUndo:'Вернуть',ideaDelAsk:'Удалить это предложение?',ideasFail:'Предложения ещё не подключены: в Supabase нужно запустить supabase/schema.sql (раздел 11).',ideaIsDone:'Сделано',staffBtn:'Панель библиотекаря',staffLead:'Введите код библиотекаря, чтобы открыть панель: журнал выдачи, дневник работы, книги, новости и списки для класса.',staffCode:'Код библиотекаря',staffEnter:'Войти в панель',staffWrong:'Неверный код. Попробуйте ещё раз.',staffBack:'Назад ко входу',staffExit:'Выйти из панели',lead:'Изменения сразу видны всем читателям сайта.',tabBooks:'Книги',tabNews:'Новости',tabLib:'О библиотеке',
  addBook:'Добавить книгу',search:'Найти по названию или автору',fAll:'Все книги',fNew:'Добавленные',fEdited:'Изменённые',fHidden:'Скрытые',
  bNew:'Добавлена',bEdited:'Изменена',bHidden:'Скрыта',edit:'Изменить',hide:'Скрыть',show:'Показать',del:'Удалить',revert:'Вернуть как было',
  newBook:'Новая книга',editBook:'Изменить книгу',fTitle:'Название',fAuthor:'Автор',fSection:'Раздел',fGenre:'Жанр',fLang:'Язык книги',fLevel:'Для кого',
  fLevelNone:'Не указано',fWhere:'Где книга',fInLib:'Есть в школьной библиотеке',fOnline:'Только онлайн',fAbout:'Описание',
  fCover:'Обложка',fCoverHint:'JPG или PNG, до 5 МБ',fFile:'Файл книги (PDF)',fFileHint:'Чтобы книгу можно было читать на сайте. До 50 МБ',fLink:'Ссылка на онлайн-версию',
  fKeepFile:'Сейчас:',fRemove:'Убрать',save:'Сохранить',cancel:'Отмена',saving:'Сохраняем…',uploading:'Загружаем файл…',saved:'Сохранено',
  needTitle:'Впишите название.',needOnline:'Для онлайн-книги добавьте PDF или ссылку.',tooBig:n=>`Файл больше ${n} МБ.`,badLink:'Ссылка должна начинаться с https://',
  confirmDel:'Удалить книгу «%s» с сайта? Это нельзя отменить.',confirmDelNews:'Удалить новость «%s»?',confirmRevert:'Вернуть книгу «%s» к исходному виду?',
  deleted:'Удалено',hidden:'Книга скрыта с сайта',shown:'Книга снова на сайте',reverted:'Книга возвращена к исходному виду',
  addNews:'Добавить новость',newsDemo:'Новости, которые вы добавите здесь, сразу появятся на сайте.',
  newsEmpty:'Новостей пока нет.',newNews:'Новая новость',editNews:'Изменить новость',nType:'Тип',nDate:'Дата',nTitle:'Заголовок',nText:'Текст',nImage:'Картинка',
  nLink:'Ссылка (необязательно)',nPublished:'Опубликовать на сайте',draft:'Черновик',
  libLead:'Эти данные показываются в разделе «О библиотеке». Пустые поля на сайте отмечены «Заполнит школа».',
  hours:'Часы работы',dayOff:'Выходной',rules:'Правила (каждое правило с новой строки)',contacts:'Контакты',room:'Кабинет',phone:'Телефон',email:'Почта',
  librarian:'Библиотекарь',libName:'Имя и фамилия',libRole:'Должность',
  noConfig:'Панель заработает, когда школа подключит Supabase (инструкция — в файле SETUP_LOGIN.md). Сейчас книги и новости меняются в файлах сайта.',
  noUser:'Войдите в аккаунт библиотекаря.',noRole:'У этого аккаунта нет прав библиотекаря. Права выдаёт администратор школы в Supabase: таблица profiles → role = librarian.',
  loadFail:'Не удалось сохранить. Проверьте интернет и права библиотекаря.',panel:'Панель',editOnSite:'Изменить в панели',inRu:'на русском',inKk:'на казахском',inEn:'на английском',optional:'необязательно',count:n=>`${n} ${plural(n,['книга','книги','книг'])}`},
kk:{title:'Кітапханашы панелі',staff:'Қызметкерлерге:',tabPosts:'Жариялау',secTitle:'Бөлімнің сипаттамасы мен материалдары',secDesc:'Бөлім сипаттамасы (барлығы көреді)',secMedia:'Бөлімнің бейне мен суреттері — сайттан жасыру үшін белгіні алыңыз',secSave:'Бөлімді сақтау',secSaved:'Бөлім сақталды',postsLead:'«Кітапхана туралы» бөлімдеріндегі жазбалар. Бөлімді таңдап, жаңалық жазыңыз — ол сайтта сол бөлімде бірден шығады.',postAdd:'Жаңа жазба',postEdit:'Жазбаны өзгерту',postTitle:'Тақырып',postText:'Мәтін',postImage:'Сурет — бірнешеуін таңдауға болады (8-ге дейін, әрқайсысы 5 МБ-қа дейін)',postVideo:'Бейне файл (телефоннан не компьютерден MP4, 50 МБ-қа дейін)',postDoc:'PDF құжат (жоспар, ереже, гайд — 50 МБ-қа дейін)',postFiles:'Файлдар: сурет, бейне, PDF, Word, презентация — бірден бірнешеуін таңдауға болады. Сайт қайсысы не екенін өзі ажыратады.',postFilesNote:'Сурет — 5 МБ-қа дейін, бейне мен құжат — 50 МБ-қа дейін.',postNow:'Тіркелген:',postDropDoc:'Құжатты алып тастау',postVideoLink:'немесе бейне сілтемесі (YouTube не Instagram)',postDropVideo:'Бейнені алып тастау',postMedia:n=>`Сурет: ${n}`,badVideoLink:'Бейне сілтемесі YouTube не Instagram-нан болуы керек.',postLink:'Сілтеме (міндетті емес)',postDate:'Күні',postShow:'Сайтта көрсету',postsEmpty:'Бұл бөлімде әзірге жазба жоқ.',postDelAsk:'«%s» жазбасын өшіру керек пе?',postsFail:'Бөлімдер әлі қосылмаған: Supabase-те supabase/schema.sql іске қосу керек (12-бөлім).',postSaved:'Жазба сақталды',postHidden:'Жасырын',tabIdeas:'Ұсыныстар',ideasLead:'Оқырмандар басты беттегі «Кітап немесе идея ұсын» пішіні арқылы не ұсынады.',ideasEmpty:'Әзірге ұсыныс жоқ.',ideaDone:'Орындалды',ideaUndo:'Қайтару',ideaDelAsk:'Бұл ұсынысты өшіру керек пе?',ideasFail:'Ұсыныстар әлі қосылмаған: Supabase-те supabase/schema.sql іске қосу керек (11-бөлім).',ideaIsDone:'Орындалды',staffBtn:'Кітапханашы панелі',staffLead:'Панельді ашу үшін кітапханашы кодын енгізіңіз: кітап беру журналы, жұмыс күнделігі, кітаптар, жаңалықтар және сынып тізімдері.',staffCode:'Кітапханашы коды',staffEnter:'Панельге кіру',staffWrong:'Код қате. Қайталап көріңіз.',staffBack:'Кіруге оралу',staffExit:'Панельден шығу',lead:'Өзгерістер сайттың барлық оқырманына бірден көрінеді.',tabBooks:'Кітаптар',tabNews:'Жаңалықтар',tabLib:'Кітапхана туралы',
  addBook:'Кітап қосу',search:'Атауы не авторы бойынша іздеу',fAll:'Барлық кітап',fNew:'Қосылғандар',fEdited:'Өзгертілгендер',fHidden:'Жасырылғандар',
  bNew:'Қосылған',bEdited:'Өзгертілген',bHidden:'Жасырылған',edit:'Өзгерту',hide:'Жасыру',show:'Көрсету',del:'Жою',revert:'Бастапқы күйге қайтару',
  newBook:'Жаңа кітап',editBook:'Кітапты өзгерту',fTitle:'Атауы',fAuthor:'Авторы',fSection:'Бөлім',fGenre:'Жанр',fLang:'Кітап тілі',fLevel:'Кімге арналған',
  fLevelNone:'Көрсетілмеген',fWhere:'Кітап қайда',fInLib:'Мектеп кітапханасында бар',fOnline:'Тек онлайн',fAbout:'Сипаттама',
  fCover:'Мұқаба',fCoverHint:'JPG не PNG, 5 МБ-қа дейін',fFile:'Кітап файлы (PDF)',fFileHint:'Кітапты сайтта оқуға болуы үшін. 50 МБ-қа дейін',fLink:'Онлайн нұсқаға сілтеме',
  fKeepFile:'Қазір:',fRemove:'Алып тастау',save:'Сақтау',cancel:'Болдырмау',saving:'Сақталуда…',uploading:'Файл жүктелуде…',saved:'Сақталды',
  needTitle:'Атауын жазыңыз.',needOnline:'Онлайн кітапқа PDF не сілтеме қосыңыз.',tooBig:n=>`Файл ${n} МБ-тан үлкен.`,badLink:'Сілтеме https:// деп басталуы керек',
  confirmDel:'«%s» кітабын сайттан жою керек пе? Мұны қайтару мүмкін емес.',confirmDelNews:'«%s» жаңалығын жою керек пе?',confirmRevert:'«%s» кітабын бастапқы күйге қайтару керек пе?',
  deleted:'Жойылды',hidden:'Кітап сайттан жасырылды',shown:'Кітап сайтқа қайта шықты',reverted:'Кітап бастапқы күйге қайтарылды',
  addNews:'Жаңалық қосу',newsDemo:'Осында қосқан жаңалықтарыңыз бірден сайтта шығады.',
  newsEmpty:'Әзірге жаңалық жоқ.',newNews:'Жаңа жаңалық',editNews:'Жаңалықты өзгерту',nType:'Түрі',nDate:'Күні',nTitle:'Тақырып',nText:'Мәтін',nImage:'Сурет',
  nLink:'Сілтеме (міндетті емес)',nPublished:'Сайтта жариялау',draft:'Жоба',
  libLead:'Бұл мәліметтер «Кітапхана туралы» бөлімінде көрсетіледі. Бос өрістер сайтта «Мектеп толтырады» деп белгіленеді.',
  hours:'Жұмыс уақыты',dayOff:'Демалыс',rules:'Ережелер (әр ереже жаңа жолдан)',contacts:'Байланыс',room:'Кабинет',phone:'Телефон',email:'Пошта',
  librarian:'Кітапханашы',libName:'Аты-жөні',libRole:'Лауазымы',
  noConfig:'Панель мектеп Supabase-ті қосқанда жұмыс істейді (нұсқаулық — SETUP_LOGIN.md файлында). Әзірге кітаптар мен жаңалықтар сайт файлдарында өзгертіледі.',
  noUser:'Кітапханашы аккаунтына кіріңіз.',noRole:'Бұл аккаунтта кітапханашы құқығы жоқ. Құқықты мектеп әкімшісі Supabase-те береді: profiles кестесі → role = librarian.',
  loadFail:'Сақтау мүмкін болмады. Интернетті және кітапханашы құқығын тексеріңіз.',panel:'Панель',editOnSite:'Панельде өзгерту',inRu:'орысша',inKk:'қазақша',inEn:'ағылшынша',optional:'міндетті емес',count:n=>`${n} кітап`},
en:{title:'Librarian panel',staff:'For staff:',tabPosts:'Publish',secTitle:'Section description and media',secDesc:'Section description (everyone sees it)',secMedia:'Section videos and photos — untick to hide from the site',secSave:'Save section',secSaved:'Section saved',postsLead:'Posts in the «About the library» sections. Pick a section and write news — it appears on the site in that section right away.',postAdd:'New post',postEdit:'Edit post',postTitle:'Title',postText:'Text',postImage:'Photos — you can pick several (up to 8, each up to 5 MB)',postVideo:'Video file (MP4 from a phone or computer, up to 50 MB)',postDoc:'PDF document (plan, rules, guide — up to 50 MB)',postFiles:'Files: photos, videos, PDF, Word, slides — several at once. The site sorts them out by itself.',postFilesNote:'Photos up to 5 MB, videos and documents up to 50 MB.',postNow:'Attached:',postDropDoc:'Remove document',postVideoLink:'or a video link (YouTube or Instagram)',postDropVideo:'Remove video',postMedia:n=>`Photos: ${n}`,badVideoLink:'The video link must be from YouTube or Instagram.',postLink:'Link (optional)',postDate:'Date',postShow:'Show on the site',postsEmpty:'No posts in this section yet.',postDelAsk:'Delete the post «%s»?',postsFail:'Sections are not connected yet: run supabase/schema.sql in Supabase (section 12).',postSaved:'Post saved',postHidden:'Hidden',tabIdeas:'Suggestions',ideasLead:'What readers suggest through the «Suggest a book or idea» form on the home page.',ideasEmpty:'No suggestions yet.',ideaDone:'Done',ideaUndo:'Undo',ideaDelAsk:'Delete this suggestion?',ideasFail:'Suggestions are not connected yet: run supabase/schema.sql in Supabase (section 11).',ideaIsDone:'Done',staffBtn:'Librarian panel',staffLead:'Enter the librarian code to open the panel: loans journal, work diary, books, news and class lists.',staffCode:'Librarian code',staffEnter:'Open the panel',staffWrong:'Wrong code. Please try again.',staffBack:'Back to sign in',staffExit:'Leave the panel',lead:'Changes are visible to every reader of the site right away.',tabBooks:'Books',tabNews:'News',tabLib:'About the library',
  addBook:'Add a book',search:'Find by title or author',fAll:'All books',fNew:'Added',fEdited:'Edited',fHidden:'Hidden',
  bNew:'Added',bEdited:'Edited',bHidden:'Hidden',edit:'Edit',hide:'Hide',show:'Show',del:'Delete',revert:'Restore original',
  newBook:'New book',editBook:'Edit book',fTitle:'Title',fAuthor:'Author',fSection:'Section',fGenre:'Genre',fLang:'Book language',fLevel:'Who it is for',
  fLevelNone:'Not set',fWhere:'Where the book is',fInLib:'In the school library',fOnline:'Online only',fAbout:'Description',
  fCover:'Cover',fCoverHint:'JPG or PNG, up to 5 MB',fFile:'Book file (PDF)',fFileHint:'So the book can be read on the site. Up to 50 MB',fLink:'Link to the online version',
  fKeepFile:'Now:',fRemove:'Remove',save:'Save',cancel:'Cancel',saving:'Saving…',uploading:'Uploading the file…',saved:'Saved',
  needTitle:'Enter a title.',needOnline:'For an online book add a PDF or a link.',tooBig:n=>`The file is larger than ${n} MB.`,badLink:'The link must start with https://',
  confirmDel:'Delete “%s” from the site? This cannot be undone.',confirmDelNews:'Delete the news item “%s”?',confirmRevert:'Restore “%s” to its original state?',
  deleted:'Deleted',hidden:'The book is hidden from the site',shown:'The book is back on the site',reverted:'The book is restored',
  addNews:'Add news',newsDemo:'News you add here appear on the site right away.',
  newsEmpty:'No news yet.',newNews:'New news item',editNews:'Edit news item',nType:'Type',nDate:'Date',nTitle:'Title',nText:'Text',nImage:'Picture',
  nLink:'Link (optional)',nPublished:'Publish on the site',draft:'Draft',
  libLead:'This is shown in “About the library”. Empty fields are marked “The school will fill this in”.',
  hours:'Opening hours',dayOff:'Closed',rules:'Rules (one rule per line)',contacts:'Contacts',room:'Room',phone:'Phone',email:'Email',
  librarian:'Librarian',libName:'Full name',libRole:'Position',
  noConfig:'The panel will work once the school connects Supabase (see SETUP_LOGIN.md). For now books and news are changed in the site files.',
  noUser:'Sign in with the librarian account.',noRole:'This account has no librarian rights. The school admin grants them in Supabase: profiles table → role = librarian.',
  loadFail:'Could not save. Check the internet connection and librarian rights.',panel:'Panel',editOnSite:'Edit in the panel',inRu:'in Russian',inKk:'in Kazakh',inEn:'in English',optional:'optional',count:n=>`${n} books`}
};
const a=(k,...x)=>{const v=ADM[lang][k]??ADM.ru[k];return typeof v==='function'?v(...x):v;};

/* ---------- librarian data: load from Supabase and merge into the catalog ---------- */
const BASE={all:ALL.slice(),school:schoolItems.slice(),online:onlineItems.slice(),news:META.news||[],library:META.library||{}};
const ORIG_KEYS=['title','author','group','section','genre','langs','level','about','cover','file','files','openable','readable','localFile','format','hay','drive'];
BASE.all.forEach(b=>{b._orig={};ORIG_KEYS.forEach(k=>{b._orig[k]=Array.isArray(b[k])?b[k].slice():b[k];});});
const hasText=o=>o&&Object.values(o).some(v=>String(v||'').trim());
const Lib={books:[],news:[],settings:null,posts:[],branchCfg:{},
  async load(){
    const sb=Account.sb;if(!sb)return;
    try{
      const [b,n,s,cl]=await Promise.all([sb.from('lib_books').select('*').order('updated_at',{ascending:false}),sb.from('lib_news').select('*').order('date',{ascending:false}),sb.from('lib_settings').select('*').eq('key','library').maybeSingle(),sb.from('class_lists').select('*')]);if(!cl.error)this.lists=cl.data||[];
      const ps=await sb.from('lib_settings').select('*').eq('key','posts').maybeSingle();if(!ps.error)this.posts=ps.data?.value?.items||[];
      const bc=await sb.from('lib_settings').select('*').eq('key','branches').maybeSingle();if(!bc.error)this.branchCfg=bc.data?.value||{};
      if(!b.error)this.books=b.data||[];if(!n.error)this.news=n.data||[];if(!s.error)this.settings=s.data?.value||null;
    }catch(e){console.warn('library data',e);return;}
    this.apply();refreshAll();
  },
  row(id){return this.books.find(r=>r.base_id===id||'L'+r.id===id);},
  apply(){
    Object.keys(byId).forEach(k=>{if(k[0]==='L')delete byId[k];});
    BASE.all.forEach(b=>{Object.assign(b,b._orig);b.langs=b._orig.langs.slice();b.files=b._orig.files&&b._orig.files.slice();delete b.libEdited;byId[b.id]=b;});
    const hidden=new Set(),added=[];
    for(const r of this.books){
      if(r.base_id){const b=byId[r.base_id];if(!b)continue;
        if(r.hidden){hidden.add(b.id);}
        Object.assign(b,{title:r.title,author:r.author||'',genre:r.genre||b.genre,langs:[r.lang],level:r.level||null,libEdited:true});
        if(r.section&&r.section!==b.section){b.section=r.section;b.group=r.section;}
        if(hasText(r.about))b.about=r.about;if(r.cover_url)b.cover=r.cover_url;
        if(r.file_url){Object.assign(b,{file:r.file_url,files:[r.file_url],openable:true,readable:true,format:'PDF',drive:null});if(b.kind!=='school')b.localFile=r.file_url;}
      }else{
        const online=!r.in_library;const drive=!r.file_url&&r.link_url?(linkInfo(r.link_url)?.embed||'').match(/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1]||null:null;let host='';try{host=r.link_url?new URL(r.link_url).hostname.replace(/^www\./,''):'';}catch{}
        const b={id:'L'+r.id,libId:r.id,isNew:true,kind:online?'online':'school',num:null,title:r.title,author:r.author||'',authorCheck:false,group:r.section,section:r.section,
          drive,format:r.file_url||drive?'PDF':online?'ONLINE':'',openable:!!(r.file_url||drive),file:r.file_url||'',files:r.file_url?[r.file_url]:[],cover:r.cover_url||null,langs:[r.lang],grades:[],
          about:hasText(r.about)?r.about:undefined,pages:null,genre:r.genre||genreFor(r.section),level:r.level||null,url:r.link_url||'',source:host,readable:!!(r.file_url||drive)};
        if(online&&(r.file_url||drive))b.localFile=r.file_url||'drive';
        if(r.hidden)hidden.add(b.id);
        byId[b.id]=b;added.push(b);
      }
    }
    ALL.forEach(b=>{b.hay=norm([b.title,b.author,b.source].join(' '));});
    added.forEach(b=>{b.hay=norm([b.title,b.author,b.source].join(' '));});
    const keep=b=>!hidden.has(b.id);
    const fill=(arr,list)=>{arr.length=0;arr.push(...list);};
    fill(schoolItems,[...added.filter(b=>b.kind==='school'),...BASE.school].filter(keep));
    fill(onlineItems,[...added.filter(b=>b.kind!=='school'),...BASE.online].filter(keep));
    fill(ALL,[...schoolItems,...onlineItems]);
    hidden.forEach(id=>{delete byId[id];});
    this.hiddenIds=hidden;this.added=added;
    const isPic=u=>/\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(u||'');
    const news=this.news.map(n=>({id:n.id,type:n.type,date:n.date,title:n.title,text:n.text||{},media:n.text?._m,updated_at:n.updated_at,image:isPic(n.image_url)?n.image_url:undefined,file:n.image_url&&!isPic(n.image_url)?n.image_url:undefined,link:n.link||undefined,published:n.published}));
    META.news=news.filter(n=>n.published).length?news.filter(n=>n.published):BASE.news;
    META.library={...BASE.library,...(this.settings||{})};
  }
};
function refreshAll(){
  updateCounts();renderAll();const editing=(currentRoute.name==='admin'&&['book','newsitem'].includes(currentRoute.arg))||(currentRoute.name==='teacher'&&currentRoute.arg==='edit');if(currentRoute.name!=='home'&&!editing)showView(currentRoute);
  syncClassLinks();
  $$('[data-reveal]').forEach(el=>el.classList.add('is-in'));
}
const isLibrarian=()=>!!(Account.user&&Account.profile?.role==='librarian');
const admBigHTML=()=>`<div class="adm-big"><a class="is-book" href="#/admin/book"><span class="adm-big-ico">${icon('book')}</span><span><b>${esc(nb('add'))}</b><small>${esc(nb('addSub'))}</small></span></a><a class="is-post" href="#/admin/posts"><span class="adm-big-ico">${icon('plus')}</span><span><b>${esc(nb('post'))}</b><small>${esc(nb('postSub'))}</small></span></a></div>`;
const admTabsHTML=cur=>`${admBigHTML()}<nav class="adm-tabs">${[['posts',a('tabPosts'),'#/admin/posts'],['loans',ln('tab'),'#/admin/loans'],['diary',dy('tab'),'#/admin/diary'],['books',a('tabBooks'),'#/admin'],['news',a('tabNews'),'#/admin/news'],['ideas',a('tabIdeas'),'#/admin/ideas'],['library',a('tabLib'),'#/admin/library'],['classes',c('title'),'#/teacher']].map(([k,l,h])=>`<a href="${h}" class="${k===cur?'is-on':''}" ${k===cur?'aria-current="page"':''}>${k==='posts'?icon('plus'):k==='loans'?icon('book'):k==='diary'?icon('clock'):''}${esc(l)}</a>`).join('')}</nav>`;

/* ---------- uploads ---------- */
async function libUpload(file,folder,maxMB){
  if(file.size>maxMB*1024*1024)throw new Error(a('tooBig',maxMB));
  const ext=(file.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'');
  const path=`${folder}/${Date.now()}-${Math.random().toString(36).slice(2,8)}.${ext}`;
  const {error}=await Account.sb.storage.from('library').upload(path,file,{contentType:file.type||undefined,upsert:false});
  if(error)throw error;
  return Account.sb.storage.from('library').getPublicUrl(path).data.publicUrl;
}

/* ---------- view ---------- */
let admFilter='all',admQuery='';
function renderAdmin(arg,params){
  const view=$('#view-admin');document.title=`${a('title')} — qytaphana69`;
  const gate=msg=>`<div class="wrap page adm"><h1 class="page-title">${a('title')}</h1><p class="page-lead">${msg}</p><div class="empty-actions" style="justify-content:flex-start">${Account.configured()&&!Account.user?`<button type="button" class="btn btn-primary" data-open-auth="login">${t('acctLogin')}</button>`:''}<button type="button" class="btn btn-quiet" data-open-staff>${icon('sliders')}<span>${esc(a('staffBtn'))}</span></button></div></div>`;
  if(!Account.configured()){view.innerHTML=gate(a('noConfig'));return;}
  if(!Account.user){view.innerHTML=gate(a('noUser'));return;}
  if(!isLibrarian()){view.innerHTML=gate(a('noRole'));return;}
  const tab=['news','library','loans','diary','ideas','posts'].includes(arg)?arg:'books';
  if(arg==='book')return params?.get('id')||params?.get('full')?renderBookForm(params?.get('id')||''):renderAddBook();
  if(arg==='newsitem')return renderNewsForm(params?.get('id')||'');
  view.innerHTML=`<div class="wrap page adm">
    <header class="adm-head"><div><p class="eyebrow">qytaphana69</p><h1 class="page-title">${a('title')}</h1><p class="page-lead">${a('lead')}</p></div><button type="button" class="btn btn-quiet btn-sm adm-exit" data-staff-exit>${icon('arrow-left')}<span>${esc(a('staffExit'))}</span></button></header>
    ${admTabsHTML(tab)}
    <div class="adm-body"></div></div>`;
  const body=$('.adm-body',view);
  if(tab==='books')admBooks(body);else if(tab==='news')admNews(body);else if(tab==='loans')admLoans(body);else if(tab==='diary')admDiary(body);else if(tab==='ideas')admIdeas(body);else if(tab==='posts')admPosts(body,params);else admLibrary(body);
}
function admItems(){
  const all=[...(Lib.added||[]),...BASE.all];
  return all.map(b=>{const r=Lib.row(b.id);return {b,r,isNew:!!b.isNew,edited:!!(r&&r.base_id),hidden:!!(Lib.hiddenIds&&Lib.hiddenIds.has(b.id))};});
}
function admBooks(body){
  body.innerHTML=`<div class="adm-bar"><label class="adm-search">${icon('search')}<input type="search" id="admQ" placeholder="${esc(a('search'))}" value="${esc(admQuery)}"></label>
    <select id="admF" class="adm-select">${['all','new','edited','hidden'].map(f=>`<option value="${f}" ${f===admFilter?'selected':''}>${esc(a('f'+f[0].toUpperCase()+f.slice(1)))}</option>`).join('')}</select>
    <a class="btn btn-primary" href="#/admin/book">${icon('plus')}<span>${a('addBook')}</span></a></div>
    <p class="adm-count" id="admCount"></p><ul class="adm-list" id="admList"></ul>`;
  const draw=()=>{
    const q=norm(admQuery);
    const rows=admItems().filter(x=>(admFilter==='all'||(admFilter==='new'&&x.isNew)||(admFilter==='edited'&&x.edited)||(admFilter==='hidden'&&x.hidden))&&(!q||norm(x.b.title+' '+x.b.author).includes(q)));
    $('#admCount').textContent=a('count',rows.length);
    $('#admList').innerHTML=rows.slice(0,200).map(({b,isNew,edited,hidden})=>`<li class="adm-row${hidden?' is-hidden':''}">
      <span class="adm-cover">${coverHTML(b,{size:'is-xs'})}</span>
      <span class="adm-main"><b>${esc(b.title)}</b><small>${esc(b.author||'')}${b.author?' · ':''}${b.section}. ${esc(sectionName(b.section))}</small>
        <span class="adm-badges">${isNew?`<i class="is-new">${a('bNew')}</i>`:''}${edited?`<i class="is-edit">${a('bEdited')}</i>`:''}${hidden?`<i class="is-hid">${a('bHidden')}</i>`:''}<i>${esc(b.kind==='school'?t('inLibrary'):t('onlineAt'))}</i></span></span>
      <span class="adm-actions"><a class="btn btn-quiet btn-sm" href="#/admin/book?id=${encodeURIComponent(b.id)}">${a('edit')}</a>
        <button type="button" class="btn btn-quiet btn-sm" data-adm="${hidden?'show':'hide'}" data-id="${b.id}">${a(hidden?'show':'hide')}</button>
        ${isNew?`<button type="button" class="btn btn-quiet btn-sm is-danger" data-adm="del" data-id="${b.id}">${a('del')}</button>`:edited?`<button type="button" class="btn btn-quiet btn-sm" data-adm="revert" data-id="${b.id}">${a('revert')}</button>`:''}</span></li>`).join('');
  };
  draw();
  $('#admQ').addEventListener('input',e=>{admQuery=e.target.value;draw();});
  $('#admF').addEventListener('change',e=>{admFilter=e.target.value;draw();});
  $('#admList').addEventListener('click',async e=>{
    const btn=e.target.closest('[data-adm]');if(!btn)return;const id=btn.dataset.id,act=btn.dataset.adm;
    const b=byId[id]||BASE.all.find(x=>x.id===id)||(Lib.added||[]).find(x=>x.id===id);const r=Lib.row(id);if(!b)return;
    const sb=Account.sb;let res;btn.disabled=true;
    try{
      if(act==='del'){if(!confirm(a('confirmDel').replace('%s',b.title)))return;res=await sb.from('lib_books').delete().eq('id',b.libId);}
      else if(act==='revert'){if(!confirm(a('confirmRevert').replace('%s',b.title)))return;res=await sb.from('lib_books').delete().eq('id',r.id);}
      else{const hide=act==='hide';res=r?await sb.from('lib_books').update({hidden:hide,updated_at:new Date().toISOString()}).eq('id',r.id):await sb.from('lib_books').insert({...rowFromItem(b),base_id:b.id,hidden:hide});}
      if(res.error)throw res.error;
      await Lib.load();toast(a(act==='del'?'deleted':act==='revert'?'reverted':act==='hide'?'hidden':'shown'));
    }catch(err){console.warn(err);toast(a('loadFail'));}finally{btn.disabled=false;}
  });
}
function rowFromItem(b){
  const o=b._orig&&!Lib.row(b.id)?b._orig:b;
  return {title:o.title,author:o.author||'',section:b.section,genre:b.genre||null,lang:(b.langs&&b.langs[0])||'kk',level:b.level||null,about:b.about||{}};
}
const optList=(pairs,cur)=>pairs.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(cur??'')?'selected':''}>${esc(l)}</option>`).join('');
const fld=(label,inner,hint='')=>`<label class="adm-field"><span>${label}</span>${inner}${hint?`<small>${hint}</small>`:''}</label>`;
const triple=(name,label,val,area,req)=>`<fieldset class="adm-tri"><legend>${label}</legend>
  ${[['ru',a('inRu')],['kk',a('inKk')],['en',a('inEn')]].map(([l,ln])=>`<label class="adm-field"><span>${ln}${req&&l==='ru'?' *':''}</span>${area?`<textarea name="${name}_${l}" rows="3">${esc(val?.[l]||'')}</textarea>`:`<input name="${name}_${l}" value="${esc(val?.[l]||'')}">`}</label>`).join('')}</fieldset>`;
function fileField(name,label,hint,accept,current){
  return `<div class="adm-field adm-file"><span>${label}</span><input type="file" name="${name}" accept="${accept}">${current?`<p class="adm-current">${a('fKeepFile')} <a href="${esc(current)}" target="_blank" rel="noopener">${esc(decodeURIComponent(current.split('/').pop()).slice(0,60))}</a> <label class="adm-inline"><input type="checkbox" name="${name}_remove"> ${a('fRemove')}</label></p>`:''}<small>${hint}</small></div>`;
}
/* ---------- «Новая книга»: the librarian drops a file and gets a book in the catalog.
   PDF is read page by page as it is; Word, EPUB, FB2 and TXT are turned into a reading page in the browser.
   Cover = first page (or the cover inside an EPUB/FB2). Files over 50 MB stay in Google Drive and open from a link. ---------- */
const AB2={
ru:{title:'Новая книга в каталог',lead:'Положите файл книги, остальное сайт заполнит сам. Вам останется проверить.',
  s1:'Файл книги',pick:'Выбрать файл с книгой',pickSub:'PDF, Word (docx), EPUB, FB2 или TXT, до 50 МБ',or:'или вставьте ссылку, если книга лежит на Google Диске или другом сайте',linkPh:'Вставьте ссылку сюда',linkAdd:'Готово',other:'Выбрать другой файл',
  reading:'Читаем книгу и делаем обложку…',read:n=>`Книга открылась, страниц: ${n}`,readTxt:'Книга открылась, её можно будет читать на сайте',readDrive:'Книга откроется прямо на сайте из Google Диска',readLink:h=>`Книга откроется на сайте ${h} по кнопке`,
  s2:'Проверьте',name:'Название',author:'Автор',must:'обязательно',opt:'не обязательно',namePh:'Например: Абай жолы',authorPh:'Например: Мұхтар Әуезов',coverBtn:'Другая обложка',noCover:'Обложку сайт нарисует сам из названия',
  what:'Какая это книга?',k:{I:'Сказки',II:'Художественная',III:'Научная, справочная',IV:'Журнал, газета',V:'Учебник'},lang:'На каком языке?',about:'О чём книга',aboutPh:'Можно оставить пустым.',
  more:'Для какого возраста (можно не трогать)',level:'Возраст',
  go:'Добавить в каталог',needFile:'Сначала выберите файл книги (шаг 1).',needName:'Осталось написать название.',ready:'Всё готово, можно добавлять.',
  up:'Загружаем книгу… Не закрывайте страницу.',saving:'Сохраняем…',done:'Готово! Книга в каталоге',open:'Открыть книгу',again:'Добавить ещё книгу',
  dup:t=>`Похоже, такая книга уже есть в каталоге: «${t}». Если это другое издание, просто продолжайте.`,see:'Посмотреть её',
  big:n=>`Файл ${n} МБ, а сайт принимает до 50. Загрузите книгу на Google Диск, включите доступ «Все, у кого есть ссылка» и вставьте ссылку сюда.`,
  badType:'Такой файл сайт не сможет показать как книгу. Сохраните его как PDF и попробуйте ещё раз.',oldDoc:'Это старый формат Word (.doc). Откройте его в Word, выберите «Сохранить как → PDF» и загрузите PDF.',djvu:'Формат DjVu браузеры не открывают. Сохраните книгу как PDF и загрузите PDF.',
  badFile:'Не получилось открыть этот файл. Возможно, он повреждён или защищён паролем.',empty:'В этом файле не нашлось текста. Сохраните книгу как PDF.',noNet:'Не получилось загрузить нужную программу. Проверьте интернет и попробуйте ещё раз, или сохраните книгу как PDF.',
  badLink:'Это не похоже на ссылку. Скопируйте адрес целиком.',folder:'Это ссылка на папку Google Диска. Откройте саму книгу и скопируйте ссылку на неё.',closed:'Google Диск не показывает эту книгу. Включите у файла доступ «Все, у кого есть ссылка» и вставьте ссылку ещё раз.',
  net:'Не получилось: похоже, пропал интернет. Ничего не потеряно, нажмите кнопку ещё раз.',fail:'Не получилось сохранить. Ничего не потеряно, нажмите кнопку ещё раз.',tile:'Новая книга',tileSub:'в каталог',add:'Добавить книгу',addSub:'PDF, Word или ссылка → сразу в каталог',post:'Выложить новость, фото или видео',postSub:'в новости или в любой раздел',full:'Полная форма со всеми полями'},
kk:{title:'Каталогқа жаңа кітап',lead:'Кітап файлын салыңыз, қалғанын сайт өзі толтырады. Сізге тек тексеру қалады.',
  s1:'Кітап файлы',pick:'Кітап файлын таңдау',pickSub:'PDF, Word (docx), EPUB, FB2 немесе TXT, 50 МБ-қа дейін',or:'немесе кітап Google Дискіде не басқа сайтта болса, сілтемесін қойыңыз',linkPh:'Сілтемені осында қойыңыз',linkAdd:'Дайын',other:'Басқа файл таңдау',
  reading:'Кітапты оқып, мұқабасын жасап жатырмыз…',read:n=>`Кітап ашылды, бет саны: ${n}`,readTxt:'Кітап ашылды, оны сайтта оқуға болады',readDrive:'Кітап Google Дискіден сайттың өзінде ашылады',readLink:h=>`Кітап батырма арқылы ${h} сайтында ашылады`,
  s2:'Тексеріңіз',name:'Атауы',author:'Авторы',must:'міндетті',opt:'міндетті емес',namePh:'Мысалы: Абай жолы',authorPh:'Мысалы: Мұхтар Әуезов',coverBtn:'Басқа мұқаба',noCover:'Мұқабаны сайт атауынан өзі салады',
  what:'Бұл қандай кітап?',k:{I:'Ертегілер',II:'Көркем әдебиет',III:'Ғылыми, анықтамалық',IV:'Журнал, газет',V:'Оқулық'},lang:'Қай тілде?',about:'Кітап не туралы',aboutPh:'Бос қалдыруға болады.',
  more:'Қай жасқа арналған (тимесеңіз де болады)',level:'Жасы',
  go:'Каталогқа қосу',needFile:'Алдымен кітап файлын таңдаңыз (1-қадам).',needName:'Атауын жазу қалды.',ready:'Бәрі дайын, қосуға болады.',
  up:'Кітап жүктелуде… Бетті жаппаңыз.',saving:'Сақталуда…',done:'Дайын! Кітап каталогта',open:'Кітапты ашу',again:'Тағы кітап қосу',
  dup:t=>`Мұндай кітап каталогта бар сияқты: «${t}». Басқа басылым болса, жалғастыра беріңіз.`,see:'Оны көру',
  big:n=>`Файл ${n} МБ, ал сайт 50-ге дейін қабылдайды. Кітапты Google Дискіге жүктеп, «Сілтемесі бар барлық адам» рұқсатын қосып, сілтемесін осында қойыңыз.`,
  badType:'Мұндай файлды сайт кітап ретінде көрсете алмайды. Оны PDF етіп сақтап, қайталаңыз.',oldDoc:'Бұл Word-тың ескі форматы (.doc). Оны Word-та ашып, «Басқаша сақтау → PDF» таңдап, PDF жүктеңіз.',djvu:'DjVu форматын браузерлер ашпайды. Кітапты PDF етіп сақтап, PDF жүктеңіз.',
  badFile:'Бұл файл ашылмады. Бүлінген немесе құпиясөзбен қорғалған болуы мүмкін.',empty:'Бұл файлдан мәтін табылмады. Кітапты PDF етіп сақтаңыз.',noNet:'Қажетті бағдарлама жүктелмеді. Интернетті тексеріп қайталаңыз немесе кітапты PDF етіп сақтаңыз.',
  badLink:'Бұл сілтемеге ұқсамайды. Мекенжайды толық көшіріңіз.',folder:'Бұл Google Диск қалтасының сілтемесі. Кітаптың өзін ашып, соның сілтемесін көшіріңіз.',closed:'Google Диск бұл кітапты көрсетпейді. Файлға «Сілтемесі бар барлық адам» рұқсатын қосып, сілтемені қайта қойыңыз.',
  net:'Болмады: интернет үзілген сияқты. Ештеңе жоғалған жоқ, батырманы қайта басыңыз.',fail:'Сақталмады. Ештеңе жоғалған жоқ, батырманы қайта басыңыз.',tile:'Жаңа кітап',tileSub:'каталогқа',add:'Кітап қосу',addSub:'PDF, Word немесе сілтеме → бірден каталогқа',post:'Жаңалық, сурет не бейне жариялау',postSub:'жаңалықтарға не кез келген бөлімге',full:'Барлық өрістері бар толық пішін'},
en:{title:'New book for the catalog',lead:'Drop the book file and the site fills in the rest. You only need to check it.',
  s1:'Book file',pick:'Choose the book file',pickSub:'PDF, Word (docx), EPUB, FB2 or TXT, up to 50 MB',or:'or paste a link if the book is in Google Drive or on another site',linkPh:'Paste the link here',linkAdd:'Done',other:'Choose another file',
  reading:'Reading the book and making a cover…',read:n=>`The book opens, pages: ${n}`,readTxt:'The book opens and can be read on the site',readDrive:'The book will open right on the site from Google Drive',readLink:h=>`The book will open on ${h} with a button`,
  s2:'Check it',name:'Title',author:'Author',must:'required',opt:'optional',namePh:'For example: Abai Zholy',authorPh:'For example: Mukhtar Auezov',coverBtn:'Another cover',noCover:'The site draws a cover from the title',
  what:'What kind of book is it?',k:{I:'Fairy tales',II:'Fiction',III:'Science, reference',IV:'Magazine, newspaper',V:'Textbook'},lang:'Which language?',about:'What it is about',aboutPh:'You can leave this empty.',
  more:'For which age (you can skip this)',level:'Age',
  go:'Add to the catalog',needFile:'First choose the book file (step 1).',needName:'Only the title is left.',ready:'Everything is ready.',
  up:'Uploading the book… Keep this page open.',saving:'Saving…',done:'Done! The book is in the catalog',open:'Open the book',again:'Add another book',
  dup:t=>`This book seems to be in the catalog already: «${t}». If it is another edition, just go on.`,see:'See it',
  big:n=>`The file is ${n} MB and the site takes up to 50. Put the book in Google Drive, turn on «Anyone with the link» and paste the link here.`,
  badType:'The site cannot show this file as a book. Save it as PDF and try again.',oldDoc:'This is the old Word format (.doc). Open it in Word, choose «Save as → PDF» and upload the PDF.',djvu:'Browsers cannot open DjVu. Save the book as PDF and upload that.',
  badFile:'This file could not be opened. It may be damaged or password-protected.',empty:'No text was found in this file. Save the book as PDF.',noNet:'A needed program did not load. Check the internet and try again, or save the book as PDF.',
  badLink:'This does not look like a link. Copy the whole address.',folder:'This link leads to a Google Drive folder. Open the book itself and copy its link.',closed:'Google Drive does not show this book. Turn on «Anyone with the link» for the file and paste the link again.',
  net:'It did not work: the internet seems to be off. Nothing is lost, press the button again.',fail:'Could not save. Nothing is lost, press the button again.',tile:'New book',tileSub:'to the catalog',add:'Add a book',addSub:'PDF, Word or a link → straight to the catalog',post:'Publish news, a photo or a video',postSub:'to the news or any section',full:'Full form with every field'}};
const nb=(k,...x)=>{const v=(AB2[lang]||AB2.ru)[k]??AB2.ru[k];return typeof v==='function'?v(...x):v;};
const loadLib=(src,ok)=>ok()?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.crossOrigin='anonymous';s.onload=()=>ok()?res():rej(new Error('NONET'));s.onerror=()=>rej(new Error('NONET'));document.head.append(s);});
/* title and author from a file name: «Жұмабаев М. Педагогика(рус).pdf», «Мұхтар Әуезов Абай жолы 1 ТОМ .pdf», «Автор - Название.pdf» */
function guessBook(file){
  let s=String(file||'').normalize('NFC').replace(/\.[a-z0-9]{2,5}$/i,'').replace(/[_\u00a0]+/g,' ').replace(/\s*\.?\s*pdf\s*$/i,'').replace(/\s*\(\d+\)\s*$/,'').replace(/\s+/g,' ').trim();
  let lg='';s=s.replace(/\s*\((рус[^)]*|орыс[^)]*|каз[^)]*|қаз[^)]*|англ?[^)]*|eng[^)]*)\)\s*/i,(m,x)=>{lg=/^(рус|орыс)/i.test(x)?'ru':/^(каз|қаз)/i.test(x)?'kk':'en';return ' ';}).trim();
  if(!/\s/.test(s)&&(s.match(/-/g)||[]).length>1)s=s.replace(/-+/g,' ');
  const tidy=x=>{x=x.replace(/^[\s.,:;–—-]+|[\s,:;–—-]+$/g,'').replace(/\s+/g,' ');if(x.length>3&&x===x.toLocaleUpperCase('ru')&&/\p{L}{3}/u.test(x))x=x.charAt(0)+x.slice(1).toLocaleLowerCase('ru');return x.replace(/\.$/,'').replace(/\s(\d+)[\s-]*том$/i,' · $1-том');};
  const w=s.split(' ');const known=[...new Set(ALL.map(b=>b.author).filter(x=>x&&x.split(' ').length>1&&x.split(' ').length<5))];
  for(let k=Math.min(4,w.length-1);k>1;k--){const head=norm(w.slice(0,k).join(' ').replace(/[.,]$/,'').replace(/-/g,' '));const au=known.find(x=>norm(x.replace(/-/g,' '))===head);if(au)return {author:au,title:tidy(w.slice(k).join(' ')),lang:lg};}
  let m=s.match(/^(\p{Lu}[\p{L}-]+\s+(?:\p{Lu}\.\s?){1,2})\s*(.{2,})$/u)||s.match(/^((?:\p{Lu}\.\s?){1,2}\p{Lu}[\p{L}-]+)[\s.,–—-]+(.{2,})$/u)||s.match(/^((?:\p{Lu}[\p{L}-]+\s+){1,2}\p{Lu}[\p{L}-]+)\s+[-–—]\s+(.{2,})$/u);
  if(m)return {author:m[1].trim(),title:tidy(m[2]),lang:lg};
  m=s.match(/^(.{2,}?)\s*\(((?:\p{Lu}[\p{L}.-]+\s*){2,3})\)$/u);if(m)return {author:m[2].trim(),title:tidy(m[1]),lang:lg};
  return {author:'',title:/\p{L}{3}/u.test(s)?tidy(s):'',lang:lg};
}
const guessLang=(text,title)=>{const L0=(text.match(/\p{L}/gu)||[]).length;if(L0>200){if((text.match(/[әғқңөұүһі]/gi)||[]).length/L0>.02)return 'kk';if((text.match(/[а-яё]/gi)||[]).length/L0>.5)return 'ru';if((text.match(/[a-z]/gi)||[]).length/L0>.7)return 'en';}return detectLang(title||'');};
const toJpeg=async src=>{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});const k=Math.min(1,900/im.naturalWidth);const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);return new Promise(ok=>c.toBlob(ok,'image/jpeg',.85));};
const inkOf=c=>{const s=document.createElement('canvas');s.width=40;s.height=56;const x=s.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,40,56);const d=x.getImageData(0,0,40,56).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]<690)n++;return n/(40*56);};
async function openPdfBook(file){
  let lib;try{lib=await loadPdfjs();}catch{throw new Error('NONET');}
  const port=new Worker(pdfWorkerURL,{type:'module'}),worker=new lib.PDFWorker({port});
  try{
    const doc=await lib.getDocument({url:URL.createObjectURL(file),worker,isEvalSupported:false,disableAutoFetch:true}).promise;
    let best=null;for(let n=1;n<=Math.min(3,doc.numPages);n++){const p=await doc.getPage(n);const v0=p.getViewport({scale:1});const v=p.getViewport({scale:760/v0.width});const c=document.createElement('canvas');c.width=Math.round(v.width);c.height=Math.round(v.height);await p.render({canvasContext:c.getContext('2d'),viewport:v,intent:'print'}).promise;if(!best)best=c;if(inkOf(c)>.02){best=c;break;}} // a blank first page is skipped
    let text='';for(const n of [...new Set([Math.min(5,doc.numPages),Math.ceil(doc.numPages/2)])]){try{text+=(await (await doc.getPage(n)).getTextContent()).items.map(i=>i.str||'').join(' ')+' ';}catch{}}
    let info={};try{info=(await doc.getMetadata()).info||{};}catch{}
    return {pages:doc.numPages,text,metaTitle:String(info.Title||''),metaAuthor:String(info.Author||''),cover:best?await new Promise(ok=>best.toBlob(ok,'image/jpeg',.85)):null};
  }catch(e){throw new Error('BADFILE');}finally{try{worker.destroy();}catch{}try{port.terminate();}catch{}}
}
/* only plain reading markup is kept: no scripts, styles, links out or form fields */
function cleanBookHTML(root){
  const ok=new Set(['P','H1','H2','H3','H4','H5','H6','B','STRONG','I','EM','U','SUB','SUP','BR','HR','UL','OL','LI','BLOCKQUOTE','TABLE','THEAD','TBODY','TR','TD','TH','IMG','DIV','SPAN','SECTION','FIGURE','FIGCAPTION','PRE']);
  const walk=n=>{let out='';for(const c of n.childNodes){if(c.nodeType===3){out+=esc(c.nodeValue);continue;}if(c.nodeType!==1)continue;const tag=c.tagName.toUpperCase().replace(/^.*:/,'');if(['SCRIPT','STYLE','HEAD','TITLE','IFRAME','OBJECT','SVG','NAV','TEMPLATE','NOSCRIPT'].includes(tag))continue;
    if(tag==='IMG'){const s=c.getAttribute('src')||'';if(/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(s))out+=`<img src="${esc(s)}" alt="">`;continue;}
    const inner=walk(c);out+=tag==='BR'||tag==='HR'?`<${tag.toLowerCase()}>`:ok.has(tag)?`<${tag.toLowerCase()}>${inner}</${tag.toLowerCase()}>`:inner;}return out;};
  return walk(root);
}
const bookPage=(title,html)=>`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>body{max-width:42rem;margin:0 auto;padding:32px 20px 80px;font:18px/1.7 Georgia,'Times New Roman',serif;color:#22243a;background:#fdf9f3;overflow-wrap:anywhere}h1,h2,h3,h4{line-height:1.3;margin:2em 0 .8em}p{margin:0 0 1em}img{display:block;max-width:100%;height:auto;margin:1.2em auto}table{border-collapse:collapse;max-width:100%}td,th{border:1px solid #cbbfae;padding:6px 8px}section+section{margin-top:3em}</style></head><body>${html}</body></html>`;
const blobURL=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b);});
async function decodeText(file){const buf=await file.arrayBuffer();const head=new TextDecoder('latin1').decode(buf.slice(0,200));const enc=(head.match(/encoding=["']([\w-]+)["']/i)||[])[1];if(enc){try{return new TextDecoder(enc).decode(buf);}catch{}}try{return new TextDecoder('utf-8',{fatal:true}).decode(buf);}catch{return new TextDecoder('windows-1251').decode(buf);}}
async function openTextBook(file,ext){
  let html='',title='',author='',lg='',cover=null;
  if(ext==='docx'){
    await loadLib('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js',()=>!!window.mammoth);
    let r;try{r=await window.mammoth.convertToHtml({arrayBuffer:await file.arrayBuffer()});}catch{throw new Error('BADFILE');}
    html=cleanBookHTML(new DOMParser().parseFromString(r.value,'text/html').body);
  }else if(ext==='epub'){
    await loadLib('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js',()=>!!window.JSZip);
    try{
      const zip=await window.JSZip.loadAsync(file);const xml=async p=>new DOMParser().parseFromString(await zip.file(p).async('string'),'application/xml');
      const opfPath=(await xml('META-INF/container.xml')).getElementsByTagNameNS('*','rootfile')[0].getAttribute('full-path');const opf=await xml(opfPath);const dir=opfPath.includes('/')?opfPath.slice(0,opfPath.lastIndexOf('/')+1):'';
      const res=(base,href)=>decodeURIComponent(new URL(href,'https://x/'+base).pathname.slice(1));const one=n=>opf.getElementsByTagNameNS('*',n)[0]?.textContent.trim()||'';
      title=one('title');author=one('creator');lg=one('language').slice(0,2).toLowerCase();
      const items={};for(const i of opf.getElementsByTagNameNS('*','item'))items[i.getAttribute('id')]={href:res(dir,i.getAttribute('href')),type:i.getAttribute('media-type')||'',prop:i.getAttribute('properties')||''};
      const pic=async p=>{const f=zip.file(p);if(!f)return '';const e=p.split('.').pop().toLowerCase();const mime={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp'}[e];if(!mime)return '';return `data:${mime};base64,${await f.async('base64')}`;};
      const cid=[...opf.getElementsByTagNameNS('*','meta')].find(m=>m.getAttribute('name')==='cover')?.getAttribute('content');const ci=Object.values(items).find(i=>/cover-image/.test(i.prop))||items[cid];if(ci)cover=await pic(ci.href);
      for(const ref of opf.getElementsByTagNameNS('*','itemref')){const it=items[ref.getAttribute('idref')];const f=it&&/html/.test(it.type)&&zip.file(it.href);if(!f)continue;const d=new DOMParser().parseFromString(await f.async('string'),'text/html');
        for(const im of d.querySelectorAll('img,image')){const src=im.getAttribute('src')||im.getAttribute('xlink:href')||im.getAttribute('href');if(!src||/^data:/.test(src))continue;const data=await pic(res(it.href.includes('/')?it.href.slice(0,it.href.lastIndexOf('/')+1):'',src));const n=d.createElement('img');n.setAttribute('src',data);im.replaceWith(n);}
        html+=`<section>${cleanBookHTML(d.body)}</section>`;}
    }catch{throw new Error('BADFILE');}
  }else if(ext==='fb2'){
    const d=new DOMParser().parseFromString(await decodeText(file),'application/xml');if(d.querySelector('parsererror'))throw new Error('BADFILE');
    const q=n=>d.getElementsByTagNameNS('*',n);const ti=q('title-info')[0]||d;const g=n=>ti.getElementsByTagNameNS('*',n)[0]?.textContent.trim()||'';
    title=g('book-title');author=[g('first-name'),g('last-name')].filter(Boolean).join(' ');lg=g('lang').slice(0,2).toLowerCase();
    const bin={};for(const b of q('binary'))bin[b.getAttribute('id')]=`data:${b.getAttribute('content-type')||'image/jpeg'};base64,${b.textContent.replace(/\s+/g,'')}`;
    const href=i=>bin[(i.getAttribute('l:href')||i.getAttribute('xlink:href')||i.getAttribute('href')||'').replace(/^#/,'')]||'';const cp=q('coverpage')[0]?.getElementsByTagNameNS('*','image')[0];if(cp)cover=href(cp);
    const walk=n=>{let o='';for(const c of n.childNodes){if(c.nodeType===3){o+=esc(c.nodeValue);continue;}if(c.nodeType!==1)continue;const k=c.localName;if(k==='image'){const s=href(c);if(/^data:image\//.test(s))o+=`<img src="${esc(s)}" alt="">`;continue;}const i=walk(c);o+=k==='title'?`<h2>${i.replace(/<\/?p>/g,' ')}</h2>`:k==='subtitle'?`<h3>${i}</h3>`:k==='p'||k==='v'||k==='text-author'?`<p>${i}</p>`:k==='empty-line'?'<br>':k==='emphasis'?`<em>${i}</em>`:k==='strong'?`<strong>${i}</strong>`:k==='section'?`<section>${i}</section>`:k==='epigraph'||k==='cite'?`<blockquote>${i}</blockquote>`:i;}return o;};
    for(const b of q('body'))html+=walk(b);
  }else html=(await decodeText(file)).split(/\r?\n\s*\r?\n|\r?\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${esc(x)}</p>`).join('');
  const text=new DOMParser().parseFromString(html,'text/html').body.textContent.replace(/\s+/g,' ').trim();if(text.length<200)throw new Error('EMPTY');
  return {html,text:text.slice(0,6000),metaTitle:title,metaAuthor:author,lang:['kk','ru','en'].includes(lg)?lg:'',cover:cover?await toJpeg(cover).catch(()=>null):null};
}
const abNew=()=>({file:null,html:null,link:'',drive:'',pages:0,state:'',msg:'',cover:null,coverURL:'',title:'',author:'',section:'II',lang:'',level:'',about:'',busy:false,done:null,touched:{}});
let abS=null;
addEventListener('beforeunload',e=>{if(abS?.busy){e.preventDefault();e.returnValue='';}});
function renderAddBook(){
  const view=$('#view-admin');document.title=`${nb('title')} — qytaphana69`;if(!abS||abS.done)abS=abNew();const S=abS;
  const setCover=b=>{if(S.coverURL.startsWith('blob:'))URL.revokeObjectURL(S.coverURL);S.cover=b||null;S.coverURL=b?URL.createObjectURL(b):'';};
  const dupOf=()=>{const n=norm(S.title.trim());if(n.length<3)return null;const plain=x=>norm(x).replace(/[^\p{L}\p{N}]+/gu,' ').trim();return ALL.find(b=>plain(b.title)===plain(S.title)&&(!S.author.trim()||!b.author||norm(b.author).split(' ').some(w=>w.length>3&&norm(S.author).includes(w))))||null;};
  const has=()=>!!(S.file||S.link);
  const fill=m=>{const g=guessBook(S.name||'');const good=x=>/\p{L}{3}/u.test(x)&&!/\.(docx?|indd|pdf|qxd)$|^(microsoft|untitled|document|без имени)/i.test(x);
    if(!S.touched.title)S.title=(m.html&&good(m.metaTitle||'')?m.metaTitle:g.title||(good(m.metaTitle||'')?m.metaTitle:'')).slice(0,300);
    if(!S.touched.author)S.author=(m.html&&m.metaAuthor?m.metaAuthor:g.author||'').slice(0,200);
    if(!S.touched.lang)S.lang=m.lang||(m.text&&m.text.length>400?guessLang(m.text,S.title):'')||g.lang||guessLang('',S.title);
    if(g.lang&&!m.text?.trim()&&!S.touched.lang)S.lang=g.lang;
    if(!S.touched.section)S.section=/ертегі|сказк|fairy/i.test(S.title)?'I':/сынып|класс|оқулық|учебник|әліппе|букварь/i.test(S.title)?'V':'II';};
  const take=async file=>{
    if(!file||S.busy||S.state==='wait')return;const ext=(file.name.split('.').pop()||'').toLowerCase();const bad=m=>{S.state='bad';S.msg=m;draw();};
    S.file=null;S.html=null;S.link='';S.drive='';S.pages=0;
    if(ext==='doc'||ext==='rtf')return bad(nb('oldDoc'));if(ext==='djvu'||ext==='djv')return bad(nb('djvu'));if(!['pdf','docx','epub','fb2','txt'].includes(ext))return bad(nb('badType'));
    const run=S.run=(S.run||0)+1;S.name=file.name;S.state='wait';S.msg=nb('reading');draw();
    try{const m=ext==='pdf'?await openPdfBook(file):await openTextBook(file,ext);if(S.run!==run)return;
      if(!S.touched.cover)setCover(m.cover);fill(m);S.pages=m.pages||0;
      const out=m.html?new File([bookPage(S.title,m.html)],'book.html',{type:'text/html'}):file;
      if(out.size>50*1048576){S.state='bad';S.msg=nb('big',Math.round(out.size/1048576));draw();return;}
      S.file=out;S.state='ok';S.msg=m.pages?nb('read',m.pages):nb('readTxt');draw();
    }catch(err){if(S.run!==run)return;console.warn('book',err);const k=String(err?.message||'');bad(k==='NONET'?nb('noNet'):k==='EMPTY'?nb('empty'):nb('badFile'));}
  };
  const takeLink=async()=>{const inp=$('[data-ab-link]',view);const raw=inp?.value.trim();if(!raw){inp?.focus();return;}const bad=m=>{S.state='bad';S.msg=m;draw(raw);};
    const i=linkInfo(raw);if(!i)return bad(nb('badLink'));if(/drive\.google\.com\/(drive\/|.*folders)/.test(i.url))return bad(nb('folder'));
    const id=(i.embed||'').match(/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1]||'';S.file=null;S.html=null;
    if(id){S.state='wait';S.msg=nb('reading');draw(raw);const thumb=`https://drive.google.com/thumbnail?id=${id}&sz=w800`;const ok=await new Promise(r=>{const im=new Image();im.referrerPolicy='no-referrer';im.onload=()=>r(im.naturalWidth>40);im.onerror=()=>r(false);im.src=thumb;setTimeout(()=>r(false),12000);});
      if(!ok)return bad(nb('closed'));S.link=i.url;S.drive=id;if(!S.cover){S.coverURL=thumb;}S.state='ok';S.msg=nb('readDrive');if(!S.lang)S.lang='kk';}
    else{S.link=i.url;S.drive='';S.state='ok';S.msg=nb('readLink',i.name);if(!S.lang)S.lang='kk';}
    draw();};
  const status=()=>{const st=$('.pw-status',view);if(!st||S.busy)return;const r=has()&&S.title.trim();st.textContent=!has()?nb('needFile'):!S.title.trim()?nb('needName'):nb('ready');st.classList.toggle('is-ready',!!r);st.classList.remove('is-bad');
    $('.pw-step[data-step-n="1"]',view)?.classList.toggle('is-ok',has());$('.pw-step[data-step-n="2"]',view)?.classList.toggle('is-ok',!!r);
    const d=dupOf(),box=$('.ab-dup',view);if(box){box.hidden=!d;box.innerHTML=d?`${icon('alert')}<span>${esc(nb('dup',d.title+(d.author?' · '+d.author:'')))} <a href="#/book/${d.id}" target="_blank">${esc(nb('see'))}</a></span>`:'';}};
  const chips=(name,list,cur)=>`<div class="ab-chips" role="group">${list.map(([v,l])=>`<button type="button" data-ab-set="${name}" data-v="${v}" class="${v===cur?'is-on':''}" aria-pressed="${v===cur}">${esc(l)}</button>`).join('')}</div>`;
  const draw=raw=>{
    if(S.done){view.innerHTML=`<div class="wrap page adm">${admTabsHTML('books')}<div class="pw pw-done"><span class="pw-done-ico">${icon('check')}</span><h2>${esc(nb('done'))}</h2><p>«${esc(S.done.title)}»</p><div class="pw-done-act"><a class="btn btn-primary" href="#/book/${S.done.id}">${icon('book')}<span>${esc(nb('open'))}</span></a><button type="button" class="btn btn-quiet" data-ab-again>${icon('plus')}<span>${esc(nb('again'))}</span></button></div></div></div>`;return;}
    const show=has()||S.title||S.cover;
    view.innerHTML=`<div class="wrap page adm"><a class="back-link" href="#/admin">${icon('arrow-left')}<span>${a('tabBooks')}</span></a><h1 class="page-title">${esc(nb('title'))}</h1><p class="page-lead">${esc(nb('lead'))}</p>
      <div class="pw">
        <section class="pw-step" data-step-n="1" data-ab-drop><h2><i>1</i>${esc(nb('s1'))}</h2>
          <button type="button" class="ab-pick${has()?' is-small':''}" data-ab-pick${S.state==='wait'?' disabled':''}><span class="pw-tile-ico">${icon(has()?'reset':'plus')}</span><span><b>${esc(nb(has()?'other':'pick'))}</b><small>${esc(nb('pickSub'))}</small></span></button>
          <input type="file" hidden data-ab-file accept=".pdf,.docx,.epub,.fb2,.txt,.doc,.djvu,application/pdf,application/epub+zip">
          ${S.msg?`<p class="ab-state is-${S.state}" role="status">${icon(S.state==='ok'?'check':S.state==='bad'?'alert':'clock')}<span>${S.name&&S.state!=='bad'&&!S.link?`<b>${esc(S.name)}</b> `:''}${esc(S.msg)}</span></p>`:''}
          ${S.file?'':`<p class="ab-or">${esc(nb('or'))}</p><div class="pw-linkrow"><input type="text" inputmode="url" class="pw-in" data-ab-link placeholder="${esc(nb('linkPh'))}" aria-label="${esc(nb('linkPh'))}" value="${esc(raw||S.link)}" autocomplete="off"><button type="button" class="btn btn-quiet" data-ab-linkadd>${esc(nb('linkAdd'))}</button></div>`}</section>
        <section class="pw-step" data-step-n="2"${show?'':' hidden'}><h2><i>2</i>${esc(nb('s2'))}</h2><div class="ab-grid">
          <div class="ab-cover">${S.coverURL?`<img src="${esc(S.coverURL)}" alt="" referrerpolicy="no-referrer">`:`<span class="ab-nocover">${esc(nb('noCover'))}</span>`}<button type="button" class="btn btn-quiet btn-sm" data-ab-coverpick>${icon('image')}<span>${esc(nb('coverBtn'))}</span></button><input type="file" hidden data-ab-cover accept="image/*"></div>
          <div class="ab-fields"><label class="pw-field"><span>${esc(nb('name'))} <em class="is-must">${esc(nb('must'))}</em></span><input class="pw-in" data-ab-f="title" maxlength="300" placeholder="${esc(nb('namePh'))}" value="${esc(S.title)}" autocomplete="off"></label><p class="ab-dup" hidden></p>
            <label class="pw-field"><span>${esc(nb('author'))} <em>${esc(nb('opt'))}</em></span><input class="pw-in" data-ab-f="author" maxlength="200" placeholder="${esc(nb('authorPh'))}" value="${esc(S.author)}" autocomplete="off"></label>
            <div class="pw-field"><span>${esc(nb('what'))}</span>${chips('section',ROMANS.map(r=>[r,nb('k')[r]]),S.section)}</div>
            <div class="pw-field"><span>${esc(nb('lang'))}</span>${chips('lang',[['kk',t('langKk')],['ru',t('langRu')],['en',t('langEn')]],S.lang)}</div>
            <label class="pw-field"><span>${esc(nb('about'))} <em>${esc(nb('opt'))}</em></span><textarea class="pw-in" data-ab-f="about" rows="3" maxlength="1500" placeholder="${esc(nb('aboutPh'))}">${esc(S.about)}</textarea></label>
            <details class="pw-more"${S.level?' open':''}><summary>${esc(nb('more'))}</summary><div class="pw-field" style="padding-top:10px">${chips('level',[['',a('fLevelNone')],...LEVELS.map(l=>[l,t('lvl_'+l)])],S.level)}</div></details></div></div></section>
        <div class="pw-go"><button type="button" class="btn btn-primary pw-go-btn" data-ab-go${S.state==='wait'?' disabled':''}>${icon('check')}<span>${esc(nb('go'))}</span></button><p class="pw-status" role="status" aria-live="polite"></p></div>
      </div></div>`;
    status();
  };
  const save=async()=>{
    if(S.busy)return;const st=()=>$('.pw-status',view);const bad=(m,n)=>{st().textContent=m;st().classList.add('is-bad');toast(m);const c=n&&$(`.pw-step[data-step-n="${n}"]`,view);if(c){c.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});c.classList.remove('is-nudge');void c.offsetWidth;c.classList.add('is-nudge');}};
    if(!has())return bad(nb('needFile'),1);if(!S.title.trim()){bad(nb('needName'),2);$('[data-ab-f="title"]',view)?.focus({preventScroll:true});return;}
    S.busy=true;$('[data-ab-go]',view).disabled=true;const say=m=>{const s=st();if(s){s.textContent=m;s.classList.remove('is-bad');}};
    try{
      say(nb('up'));if(S.file&&!S.fileURL)S.fileURL=await libUpload(S.file,'books',50);
      let cover=S.cover?S.savedCover||(S.savedCover=await libUpload(new File([S.cover],'cover.jpg',{type:'image/jpeg'}),'covers',5)):S.drive?S.coverURL:null;
      say(nb('saving'));const about=S.about.trim();
      const row={title:S.title.trim(),author:S.author.trim(),section:S.section,genre:genreFor(S.section),lang:S.lang||'kk',level:S.level||null,about:about?{[detectLang(about)]:about}:{},cover_url:cover,file_url:S.fileURL||null,link_url:S.link||null,in_library:!!(S.file||S.drive),updated_at:new Date().toISOString()};
      const res=await Account.sb.from('lib_books').insert(row).select();if(res.error)throw res.error;const saved=res.data?.[0];if(!saved)throw new Error('empty');
      if(S.coverURL.startsWith('blob:'))URL.revokeObjectURL(S.coverURL);Object.assign(S,abNew(),{done:{id:'L'+saved.id,title:row.title}});
      Lib.books.unshift(saved);Lib.apply();updateCounts();renderAll();draw();scrollTo({top:0,behavior:'auto'});
    }catch(err){console.warn('book',err);S.busy=false;$('[data-ab-go]',view).disabled=false;const m=String(err?.message||err);bad(/МБ|MB/.test(m)?m:/fetch|network|load failed/i.test(m)?nb('net'):nb('fail'));}
  };
  draw();
  view.firstElementChild.dataset.ab='1';
  view.onclick=e=>{let x;const g=s=>(x=e.target.closest(s));if(!abS||currentRoute.arg!=='book'||S!==abS)return;
    if(g('[data-ab-again]')){abS=null;return renderAddBook();}if(S.busy)return;
    if(g('[data-ab-pick]'))return $('[data-ab-file]',view).click();if(g('[data-ab-coverpick]'))return $('[data-ab-cover]',view).click();
    if(g('[data-ab-linkadd]'))return void takeLink();if(g('[data-ab-go]'))return void save();
    if(g('[data-ab-set]')){S[x.dataset.abSet]=x.dataset.v;S.touched[x.dataset.abSet]=1;x.parentElement.querySelectorAll('button').forEach(b=>{const on=b===x;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));});}};
  view.oninput=e=>{const f=e.target.dataset?.abF;if(f&&S===abS){S[f]=e.target.value;S.touched[f]=1;status();}};
  view.onchange=async e=>{if(S!==abS)return;if(e.target.matches('[data-ab-file]')){const f=e.target.files[0];e.target.value='';take(f);}
    if(e.target.matches('[data-ab-cover]')){const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f);try{setCover(await toJpeg(u));S.savedCover=null;S.touched.cover=1;draw();}catch{toast(pw('badPhoto'));}finally{URL.revokeObjectURL(u);}}};
  view.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('[data-ab-link]')){e.preventDefault();takeLink();}};
  view.ondragover=e=>{const z=e.target.closest('[data-ab-drop]');if(z){e.preventDefault();z.classList.add('is-drag');}};
  view.ondragleave=e=>{const z=e.target.closest('[data-ab-drop]');if(z&&!z.contains(e.relatedTarget))z.classList.remove('is-drag');};
  view.ondrop=e=>{const z=e.target.closest('[data-ab-drop]');if(!z)return;e.preventDefault();z.classList.remove('is-drag');take(e.dataTransfer.files[0]);};
}
function renderBookForm(id){
  const view=$('#view-admin');
  const b=id?(byId[id]||BASE.all.find(x=>x.id===id)||(Lib.added||[]).find(x=>x.id===id)):null;
  const r=b?Lib.row(b.id):null;
  const v=r?{...r,about:r.about||{}}:b?{title:b.title,author:b.author,section:b.section,genre:b.genre,lang:b.langs[0],level:b.level,about:b.about||{},in_library:b.kind==='school',cover_url:null,file_url:null,link_url:b.url||''}:{section:'II',genre:'prose',lang:'kk',level:'',about:{},in_library:true};
  const base=b&&!b.isNew;
  view.innerHTML=`<div class="wrap page adm"><a class="back-link" href="#/admin">${icon('arrow-left')}<span>${a('title')}</span></a>
    <h1 class="page-title">${a(b?'editBook':'newBook')}</h1>${b?`<p class="page-lead">${esc(b.title)}</p>`:''}
    <form class="adm-form" novalidate>
      <div class="adm-grid">
        ${fld(a('fTitle')+' *',`<input name="title" required maxlength="300" value="${esc(v.title||'')}">`)}
        ${fld(a('fAuthor'),`<input name="author" maxlength="200" value="${esc(v.author||'')}">`)}
        ${fld(a('fSection'),`<select name="section">${optList(ROMANS.map(s=>[s,`${s}. ${sectionName(s)}`]),v.section)}</select>`)}
        ${fld(a('fGenre'),`<select name="genre">${optList(GENRES.map(g=>[g,t('g_'+g)]),v.genre)}</select>`)}
        ${fld(a('fLang'),`<select name="lang">${optList([['kk',t('langKk')],['ru',t('langRu')],['en',t('langEn')]],v.lang)}</select>`)}
        ${fld(a('fLevel'),`<select name="level">${optList([['',a('fLevelNone')],...LEVELS.map(l=>[l,t('lvl_'+l)])],v.level||'')}</select>`)}
      </div>
      ${base?'':`<fieldset class="adm-where"><legend>${a('fWhere')}</legend><label class="adm-inline"><input type="radio" name="where" value="lib" ${v.in_library!==false?'checked':''}> ${a('fInLib')}</label><label class="adm-inline"><input type="radio" name="where" value="online" ${v.in_library===false?'checked':''}> ${a('fOnline')}</label></fieldset>`}
      ${triple('about',a('fAbout'),v.about,true,false)}
      <div class="adm-grid">
        ${fileField('cover',a('fCover'),a('fCoverHint'),'image/jpeg,image/png,image/webp',v.cover_url)}
        ${fileField('file',a('fFile'),a('fFileHint'),'application/pdf',v.file_url)}
        ${base?'':fld(a('fLink'),`<input name="link" type="url" placeholder="https://" value="${esc(v.link_url||'')}">`,a('optional'))}
      </div>
      <p class="adm-msg" role="status" aria-live="polite"></p>
      <div class="adm-submit"><button type="submit" class="btn btn-primary">${a('save')}</button><a class="btn btn-quiet" href="#/admin">${a('cancel')}</a></div>
    </form></div>`;
  const form=$('.adm-form',view),msg=$('.adm-msg',view);
  form.addEventListener('submit',async e=>{
    e.preventDefault();const f=new FormData(form);const say=m=>{msg.textContent=m;};
    const title=String(f.get('title')||'').trim();if(!title)return say(a('needTitle'));
    const link=String(f.get('link')||'').trim();if(link&&!/^https:\/\//i.test(link))return say(a('badLink'));
    const about={};['ru','kk','en'].forEach(l=>{const x=String(f.get('about_'+l)||'').trim();if(x)about[l]=x;});
    const online=!base&&f.get('where')==='online';
    const coverFile=f.get('cover'),bookFile=f.get('file');
    const hasNewFile=bookFile&&bookFile.size>0;
    let cover=f.get('cover_remove')?null:(v.cover_url||null),file=f.get('file_remove')?null:(v.file_url||null);
    if(online&&!hasNewFile&&!file&&!link)return say(a('needOnline'));
    const btn=$('[type=submit]',form);btn.disabled=true;
    try{
      if(coverFile&&coverFile.size){say(a('uploading'));cover=await libUpload(coverFile,'covers',5);}
      if(hasNewFile){say(a('uploading'));file=await libUpload(bookFile,'books',50);}
      say(a('saving'));
      const row={title,author:String(f.get('author')||'').trim(),section:f.get('section'),genre:f.get('genre'),lang:f.get('lang'),level:f.get('level')||null,about,cover_url:cover,file_url:file,updated_at:new Date().toISOString()};
      let res;
      if(base)res=r?await Account.sb.from('lib_books').update(row).eq('id',r.id):await Account.sb.from('lib_books').insert({...row,base_id:b.id});
      else{Object.assign(row,{in_library:!online,link_url:link||null});res=r?await Account.sb.from('lib_books').update(row).eq('id',r.id):await Account.sb.from('lib_books').insert(row);}
      if(res.error)throw res.error;
      await Lib.load();toast(a('saved'));location.hash='#/admin';
    }catch(err){console.warn(err);say(err?.message&&/МБ|MB/.test(err.message)?err.message:a('loadFail'));}finally{btn.disabled=false;}
  });
}
function admNews(body){
  const list=Lib.news;
  body.innerHTML=`<div class="adm-bar"><span></span><a class="btn btn-primary" href="#/admin/posts?branch=news">${icon('plus')}<span>${a('addNews')}</span></a></div>
    ${list.length?'':`<p class="adm-note">${a('newsDemo')}</p>`}
    <ul class="adm-list">${list.length?list.map(n=>`<li class="adm-row${n.published?'':' is-hidden'}"><span class="adm-date">${esc(fmtDate(n.date,{day:'numeric',month:'short',year:'numeric'}))}</span>
      <span class="adm-main"><b>${esc(L(n.title))}</b><small>${esc(t('news_'+n.type))}${n.published?'':' · '+a('draft')}</small></span>
      <span class="adm-actions"><a class="btn btn-quiet btn-sm" href="${newsLangs(n).length>1?`#/admin/newsitem?id=${n.id}`:`#/admin/posts?branch=news&edit=${n.id}`}">${a('edit')}</a><button type="button" class="btn btn-quiet btn-sm is-danger" data-del-news="${n.id}">${a('del')}</button></span></li>`).join(''):`<li class="adm-empty">${a('newsEmpty')}</li>`}</ul>`;
  body.addEventListener('click',async e=>{const btn=e.target.closest('[data-del-news]');if(!btn)return;const n=Lib.news.find(x=>x.id===btn.dataset.delNews);if(!n||!confirm(a('confirmDelNews').replace('%s',L(n.title))))return;
    const res=await Account.sb.from('lib_news').delete().eq('id',n.id);if(res.error){toast(a('loadFail'));return;}await Lib.load();toast(a('deleted'));});
}
function renderNewsForm(id){
  const view=$('#view-admin');const n=Lib.news.find(x=>x.id===id)||{type:'library',date:todayKey(),title:{},text:{},published:true};
  view.innerHTML=`<div class="wrap page adm"><a class="back-link" href="#/admin/news">${icon('arrow-left')}<span>${a('tabNews')}</span></a>
    <h1 class="page-title">${a(n.id?'editNews':'newNews')}</h1>
    <form class="adm-form" novalidate>
      <div class="adm-grid">${fld(a('nType'),`<select name="type">${optList(NEWS_TYPES.map(x=>[x,t('news_'+x)]),n.type)}</select>`)}${fld(a('nDate'),`<input type="date" name="date" value="${esc(n.date)}" required>`)}</div>
      ${triple('title',a('nTitle'),n.title,false,true)}
      ${triple('text',a('nText'),n.text,true,false)}
      <div class="adm-grid">${fileField('image',a('nImage'),a('fCoverHint'),'image/jpeg,image/png,image/webp',n.image_url)}${fld(a('nLink'),`<input name="link" value="${esc(n.link||'')}" placeholder="https:// или #/catalog">`)}</div>
      <label class="adm-inline adm-pub"><input type="checkbox" name="published" ${n.published?'checked':''}> ${a('nPublished')}</label>
      <p class="adm-msg" role="status" aria-live="polite"></p>
      <div class="adm-submit"><button type="submit" class="btn btn-primary">${a('save')}</button><a class="btn btn-quiet" href="#/admin/news">${a('cancel')}</a></div>
    </form></div>`;
  const form=$('.adm-form',view),msg=$('.adm-msg',view);
  form.addEventListener('submit',async e=>{
    e.preventDefault();const f=new FormData(form);
    const pick=k=>{const o={};['ru','kk','en'].forEach(l=>{const x=String(f.get(k+'_'+l)||'').trim();if(x)o[l]=x;});return o;};
    const title=pick('title');if(!title.ru&&!title.kk){msg.textContent=a('needTitle');return;}
    const link=String(f.get('link')||'').trim();if(link&&!/^(https:\/\/|#\/)/i.test(link)){msg.textContent=a('badLink');return;}
    const btn=$('[type=submit]',form);btn.disabled=true;
    try{
      let image=f.get('image_remove')?null:(n.image_url||null);const img=f.get('image');
      if(img&&img.size){msg.textContent=a('uploading');image=await libUpload(img,'news',5);}
      msg.textContent=a('saving');
      const row={type:f.get('type'),date:f.get('date')||todayKey(),title,text:{...pick('text'),...(n.text?._m?{_m:n.text._m}:{})},image_url:image,link:link||null,published:!!f.get('published'),updated_at:new Date().toISOString()};
      const res=n.id?await Account.sb.from('lib_news').update(row).eq('id',n.id):await Account.sb.from('lib_news').insert(row);
      if(res.error)throw res.error;
      await Lib.load();toast(a('saved'));location.hash='#/admin/news';
    }catch(err){console.warn(err);msg.textContent=err?.message&&/МБ|MB/.test(err.message)?err.message:a('loadFail');}finally{btn.disabled=false;}
  });
}
function admLibrary(body){
  const s=Lib.settings||{};const hours=Array.isArray(s.hours)&&s.hours.length===7?s.hours:Array(7).fill(null);
  const days=t('days');const rules=s.rules||{};const c=s.contacts||{};const lb=s.librarian||{};
  body.innerHTML=`<p class="adm-note">${a('libLead')}</p><form class="adm-form" novalidate>
    <fieldset class="adm-hours"><legend>${a('hours')}</legend>${days.map((d,i)=>{const h=hours[i];return `<div class="adm-day"><b>${esc(d)}</b><input type="time" name="h${i}a" value="${h?esc(h[0]):'09:00'}" ${h?'':'disabled'}><span>–</span><input type="time" name="h${i}b" value="${h?esc(h[1]):'17:00'}" ${h?'':'disabled'}><label class="adm-inline"><input type="checkbox" name="h${i}off" ${h?'':'checked'} data-off="${i}"> ${a('dayOff')}</label></div>`;}).join('')}</fieldset>
    <fieldset class="adm-tri"><legend>${a('rules')}</legend>${[['ru',a('inRu')],['kk',a('inKk')],['en',a('inEn')]].map(([l,ln])=>`<label class="adm-field"><span>${ln}</span><textarea name="rules_${l}" rows="4">${esc((rules[l]||[]).join('\n'))}</textarea></label>`).join('')}</fieldset>
    <fieldset class="adm-grid"><legend>${a('contacts')}</legend>${fld(a('room'),`<input name="room" value="${esc(c.room||'')}">`)}${fld(a('phone'),`<input name="phone" type="tel" value="${esc(c.phone||'')}">`)}${fld(a('email'),`<input name="cemail" type="email" value="${esc(c.email||'')}">`)}</fieldset>
    <fieldset class="adm-grid"><legend>${a('librarian')}</legend>${fld(a('libName'),`<input name="lname" value="${esc(lb.name||'')}">`)}${fld(a('libRole')+' · '+a('inRu'),`<input name="lrole_ru" value="${esc(lb.role?.ru||'')}">`)}${fld(a('libRole')+' · '+a('inKk'),`<input name="lrole_kk" value="${esc(lb.role?.kk||'')}">`)}</fieldset>
    <p class="adm-msg" role="status" aria-live="polite"></p>
    <div class="adm-submit"><button type="submit" class="btn btn-primary">${a('save')}</button></div></form>`;
  const form=$('.adm-form',body),msg=$('.adm-msg',body);
  form.addEventListener('change',e=>{const i=e.target.dataset.off;if(i!==undefined){form[`h${i}a`].disabled=form[`h${i}b`].disabled=e.target.checked;}});
  form.addEventListener('submit',async e=>{
    e.preventDefault();const f=new FormData(form);const btn=$('[type=submit]',form);btn.disabled=true;msg.textContent=a('saving');
    const hrs=days.map((_,i)=>f.get(`h${i}off`)?null:[f.get(`h${i}a`)||'09:00',f.get(`h${i}b`)||'17:00']);
    const rl={};['ru','kk','en'].forEach(l=>{const arr=String(f.get('rules_'+l)||'').split('\n').map(x=>x.trim()).filter(Boolean);if(arr.length)rl[l]=arr;});
    const room=String(f.get('room')||'').trim(),phone=String(f.get('phone')||'').trim(),email=String(f.get('cemail')||'').trim(),name=String(f.get('lname')||'').trim();
    const role={};['ru','kk'].forEach(l=>{const x=String(f.get('lrole_'+l)||'').trim();if(x)role[l]=x;});
    const value={hours:hrs.some(Boolean)?hrs:null,rules:Object.keys(rl).length?rl:null,contacts:room||phone||email?{room,phone,email}:null,librarian:name?{name,role:Object.keys(role).length?role:null}:null};
    try{const res=await Account.sb.from('lib_settings').upsert({key:'library',value,updated_at:new Date().toISOString()});if(res.error)throw res.error;await Lib.load();toast(a('saved'));msg.textContent='';}
    catch(err){console.warn(err);msg.textContent=a('loadFail');}finally{btn.disabled=false;}
  });
}

/* ================================================================== CLASS READING LISTS
   #/classes — everyone sees published lists; #/teacher — a teacher makes lists for their classes.
   Who is a teacher is decided on the server (profiles.role = 'teacher', schema.sql §6). */
const CLS={
ru:{title:'Списки для класса',staffTeacher:'Учителям',lead:'Книги, которые учителя выбрали для своих классов.',all:'Все классы',grade:n=>`${n} класс`,books:n=>`${n} ${n%10===1&&n%100!==11?'книга':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'книги':'книг'}`,
  empty:'Учителя ещё не добавили списки.',emptyGrade:'Для этого класса списков пока нет.',teacher:'Учитель',back:'Все списки',notFound:'Список не найден',
  panel:'Мои списки',pTitle:'Мои списки для класса',pLead:'Соберите книги для своего класса — ученики увидят список на сайте.',newList:'Новый список',
  edit:'Изменить',open:'Открыть',del:'Удалить',draft:'Черновик',published:'На сайте',noLists:'У вас пока нет списков.',
  fGrade:'Класс',fLetter:'Буква',fLetterHint:'Например, А — необязательно',fTitle:'Название списка',fTitlePh:'Например: Летнее чтение',fTeacher:'Как подписать учителя',fTeacherPh:'Например: Айгуль Сериковна',
  fNote:'Комментарий для учеников',fNotePh:'Что прочитать в первую очередь, к какому сроку…',fPub:'Показать список на сайте',fBooks:'Книги в списке',fFind:'Найти книгу в каталоге',
  add:'Добавить',added:'Уже в списке',up:'Выше',down:'Ниже',remove:'Убрать',noBooks:'Добавьте книги через поиск ниже.',max:'В списке может быть до 60 книг.',
  save:'Сохранить',cancel:'Отмена',saving:'Сохраняем…',saved:'Список сохранён',needTitle:'Впишите название списка.',needBooks:'Добавьте хотя бы одну книгу.',
  confirmDel:'Удалить список «%s»?',deleted:'Список удалён',fail:'Не удалось сохранить. Проверьте интернет и права учителя.',
  noConfig:'Списки заработают, когда школа подключит Supabase (инструкция — в SETUP_LOGIN.md).',noUser:'Войдите в аккаунт учителя.',
  noRole:'У этого аккаунта нет прав учителя. Их выдаёт администратор школы в Supabase: таблица profiles → role = teacher.',quickHint:'Книги от учителей',by:'Автор списка'},
kk:{title:'Сыныпқа арналған тізімдер',staffTeacher:'Мұғалімдерге',lead:'Мұғалімдер өз сыныптарына таңдаған кітаптар.',all:'Барлық сынып',grade:n=>`${n}-сынып`,books:n=>`${n} кітап`,
  empty:'Мұғалімдер әлі тізім қоспады.',emptyGrade:'Бұл сыныпқа әзірге тізім жоқ.',teacher:'Мұғалім',back:'Барлық тізім',notFound:'Тізім табылмады',
  panel:'Менің тізімдерім',pTitle:'Сыныпқа арналған тізімдерім',pLead:'Сыныбыңызға кітаптар жинаңыз — оқушылар тізімді сайттан көреді.',newList:'Жаңа тізім',
  edit:'Өзгерту',open:'Ашу',del:'Жою',draft:'Жоба',published:'Сайтта',noLists:'Сізде әлі тізім жоқ.',
  fGrade:'Сынып',fLetter:'Әрпі',fLetterHint:'Мысалы, А — міндетті емес',fTitle:'Тізім атауы',fTitlePh:'Мысалы: Жазғы оқу',fTeacher:'Мұғалімнің аты',fTeacherPh:'Мысалы: Айгүл Серікқызы',
  fNote:'Оқушыларға түсініктеме',fNotePh:'Алдымен не оқу керек, қай мерзімге дейін…',fPub:'Тізімді сайтта көрсету',fBooks:'Тізімдегі кітаптар',fFind:'Каталогтан кітап іздеу',
  add:'Қосу',added:'Тізімде бар',up:'Жоғары',down:'Төмен',remove:'Алып тастау',noBooks:'Төмендегі іздеу арқылы кітап қосыңыз.',max:'Тізімде 60 кітапқа дейін болады.',
  save:'Сақтау',cancel:'Болдырмау',saving:'Сақталуда…',saved:'Тізім сақталды',needTitle:'Тізім атауын жазыңыз.',needBooks:'Кемінде бір кітап қосыңыз.',
  confirmDel:'«%s» тізімін жою керек пе?',deleted:'Тізім жойылды',fail:'Сақтау мүмкін болмады. Интернетті және мұғалім құқығын тексеріңіз.',
  noConfig:'Тізімдер мектеп Supabase-ті қосқанда жұмыс істейді (нұсқаулық — SETUP_LOGIN.md).',noUser:'Мұғалім аккаунтына кіріңіз.',
  noRole:'Бұл аккаунтта мұғалім құқығы жоқ. Оны мектеп әкімшісі Supabase-те береді: profiles кестесі → role = teacher.',quickHint:'Мұғалімдерден кітаптар',by:'Тізім авторы'},
en:{title:'Class reading lists',staffTeacher:'Teachers',lead:'Books that teachers chose for their classes.',all:'All grades',grade:n=>`Grade ${n}`,books:n=>`${n} book${n===1?'':'s'}`,
  empty:'Teachers have not added any lists yet.',emptyGrade:'No lists for this grade yet.',teacher:'Teacher',back:'All lists',notFound:'List not found',
  panel:'My lists',pTitle:'My class reading lists',pLead:'Put together books for your class — students will see the list on the site.',newList:'New list',
  edit:'Edit',open:'Open',del:'Delete',draft:'Draft',published:'On the site',noLists:'You have no lists yet.',
  fGrade:'Grade',fLetter:'Letter',fLetterHint:'For example, A — optional',fTitle:'List title',fTitlePh:'For example: Summer reading',fTeacher:'Teacher name to show',fTeacherPh:'For example: Ms Aigul',
  fNote:'Note for students',fNotePh:'What to read first, by when…',fPub:'Show the list on the site',fBooks:'Books in the list',fFind:'Find a book in the catalog',
  add:'Add',added:'In the list',up:'Up',down:'Down',remove:'Remove',noBooks:'Add books using the search below.',max:'A list can have up to 60 books.',
  save:'Save',cancel:'Cancel',saving:'Saving…',saved:'List saved',needTitle:'Enter a list title.',needBooks:'Add at least one book.',
  confirmDel:'Delete the list “%s”?',deleted:'List deleted',fail:'Could not save. Check the internet connection and teacher rights.',
  noConfig:'Lists will work once the school connects Supabase (see SETUP_LOGIN.md).',noUser:'Sign in with a teacher account.',
  noRole:'This account has no teacher rights. The school admin grants them in Supabase: profiles table → role = teacher.',quickHint:'Books from teachers',by:'List author'}
};
const c=(k,...x)=>{const v=CLS[lang][k]??CLS.ru[k];return typeof v==='function'?v(...x):v;};
const isTeacher=()=>!!(Account.user&&['teacher','librarian'].includes(Account.profile?.role));
const classLabel=l=>`${l.grade}${l.class_letter?' '+l.class_letter:''}`;
const listBooks=l=>(l.book_ids||[]).map(id=>byId[id]).filter(Boolean);
const publicLists=()=>(Lib.lists||[]).filter(l=>l.published).sort((x,y)=>x.grade-y.grade||String(x.class_letter).localeCompare(y.class_letter)||String(y.updated_at).localeCompare(x.updated_at));
function syncClassLinks(){document.body.classList.toggle('has-class-lists',publicLists().length>0);}
const ICON_I='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5 12 3l8.5 3.5L12 10z"/><path d="M6.5 8v4.5c3 2.3 8 2.3 11 0V8"/><path d="M20.5 6.5V12"/></svg>';

function renderClasses(arg,params){
  const view=$('#view-classes');
  if(arg)return renderClassList(arg);
  const lists=publicLists();const g=Number(params?.get('g'))||0;
  const grades=[...new Set(lists.map(l=>l.grade))].sort((x,y)=>x-y);
  const shown=g?lists.filter(l=>l.grade===g):lists;
  const card=(l,i)=>{const bs=listBooks(l);return `<a class="cl-card" href="#/classes/${l.id}" style="--i:${i}">
      <span class="cl-badge"><b>${l.grade}</b>${l.class_letter?`<i>${esc(l.class_letter)}</i>`:''}</span>
      <span class="cl-text"><small>${esc(c('grade',l.grade))}${l.class_letter?' '+esc(l.class_letter):''}</small><b>${esc(l.title)}</b>${l.teacher_name?`<em>${esc(l.teacher_name)}</em>`:''}<span class="cl-count">${esc(c('books',bs.length))}</span></span>
      <span class="cl-covers">${bs.slice(0,3).map(b=>coverHTML(b,{size:'is-xs'})).join('')}</span></a>`;};
  view.innerHTML=`<div class="wrap page cl-page">
    <header class="cl-hero"><span class="cl-hero-ico">${ICON_I}</span><div><h1 class="page-title">${c('title')}</h1><p class="page-lead">${c('lead')}</p></div></header>
    ${grades.length>1?`<div class="cl-grades">${[0,...grades].map(x=>`<a class="pk-chip${x===g?' is-on':''}" href="#/classes${x?'?g='+x:''}">${x?esc(c('grade',x)):esc(c('all'))}</a>`).join('')}</div>`:''}
    ${shown.length?`<div class="cl-grid">${shown.map(card).join('')}</div>`:`<p class="adm-note">${c(lists.length?'emptyGrade':'empty')}</p>`}
  </div>`;
  document.title=`${c('title')} — qytaphana69`;
}
function renderClassList(id){
  const view=$('#view-classes');const l=(Lib.lists||[]).find(x=>x.id===id);
  if(!l){view.innerHTML=`<div class="wrap page"><a class="back-link" href="#/classes">${icon('arrow-left')}<span>${c('back')}</span></a><h1 class="page-title">${c('notFound')}</h1></div>`;return;}
  const bs=listBooks(l);
  view.innerHTML=`<div class="wrap page cl-page"><a class="back-link" href="#/classes">${icon('arrow-left')}<span>${c('back')}</span></a>
    <header class="cl-detail"><span class="cl-badge is-big"><b>${l.grade}</b>${l.class_letter?`<i>${esc(l.class_letter)}</i>`:''}</span>
      <div><p class="eyebrow">${esc(c('grade',l.grade))}${l.class_letter?' '+esc(l.class_letter):''} · ${esc(c('books',bs.length))}</p><h1 class="page-title">${esc(l.title)}</h1>
      ${l.teacher_name?`<p class="cl-teacher">${c('teacher')}: <b>${esc(l.teacher_name)}</b></p>`:''}</div></header>
    ${l.note?`<p class="cl-note">${esc(l.note)}</p>`:''}
    <div class="cl-books">${bs.map((b,i)=>`<div class="cl-book"><span class="cl-num">${i+1}</span>${bookCard(b,i)}</div>`).join('')}</div></div>`;
  document.title=`${l.title} — qytaphana69`;
}

/* ================================================================== BOOK LOANS («Выдача книг», librarian only)
   Tables lib_students, lib_stock, lib_loans (supabase/schema.sql, section 9): only librarians can read or change them.
   One lib_loans row = one copy handed to one student; empty returned_at = the student still has it.
   In the library = copies in the stock minus copies on loan, so issuing lowers it and «Вернул» raises it again. */
const LN={
ru:{tab:'Выдача книг',lead:'Кто из учеников какие книги взял. Выдали книгу — она записывается ученику как долг, а в фонде становится на одну меньше. Ученик вернул — нажмите «Вернул», и книга снова в фонде.',
  sTotal:'Экземпляров в фонде',sOut:'На руках у учеников',sIn:'Сейчас в библиотеке',sDebtors:'Учеников с долгом',
  vClasses:'Классы и ученики',vStock:'Фонд: сколько экземпляров',vDebtors:'Все долги',debtLead:'Все ученики с книгами на руках — сначала те, у кого книга дольше всего.',debtTb:'Показывать учебники',debtNone:'Долгов нет — все книги в библиотеке.',debtOpen:'Открыть класс',
  noClasses:'Классов пока нет. Добавьте класс и впишите учеников.',newClass:'Новый класс',cGrade:'Класс',cLetter:'Буква',cNames:'Ученики — каждый с новой строки',cAdd:'Добавить класс',
  classTitle:(g,l)=>l?`${g} «${l}» класс`:`${g} класс`,
  nStudents:n=>`${n} ${plural(n,['ученик','ученика','учеников'])}`,onHands:n=>`на руках ${n} ${plural(n,['книга','книги','книг'])}`,
  addStudents:'Добавить учеников',addStudentsBtn:'Добавить',
  issueAll:'Выдать всему классу',issueAllHint:'Каждый ученик класса, у которого этой книги ещё нет, получит по одному экземпляру — как в бланке выдачи учебников.',issueAllBtn:'Выдать классу',
  pickPh:'Начните вводить название книги или учебника…',pickAdd:'Добавить',pickHint:'Можно выбрать несколько книг подряд. Если книги ещё нет в фонде, она добавится в фонд сама.',pickNone:'Выберите хотя бы одну книгу: начните вводить название и нажмите «Добавить».',askTotal:t=>`Книги «${t}» ещё нет в фонде. Сколько её экземпляров есть в библиотеке?`,issuedMany:(n,s)=>`Выдано книг: ${n} — ${s}`,stockEmptyNote:'В фонде пока нет книг. Добавьте их во вкладке «Фонд» — или просто впишите название при выдаче, и книга добавится в фонд сама.',left2:n=>`осталось ${n}`,notInStock:'нет в фонде — добавится',
  find:'Найти ученика',issue:'Выдать',issueBtn:'Выдать',pick:'Выберите книгу из фонда',left:n=>`осталось ${n}`,none:'нет в наличии',qty:'Сколько экземпляров',
  noDebt:'Долгов нет',returned:'Вернул',returnedToast:(b,s)=>`«${b}» вернули: ${s}. Книга снова в фонде.`,issuedToast:(b,s)=>`«${b}» выдана: ${s}`,
  issuedAllToast:(n,b)=>`«${b}» выдана ${n} ${plural(n,['ученику','ученикам','ученикам'])}`,
  notEnough:n=>`В библиотеке осталось только ${n}.`,allHave:'У всех учеников класса эта книга уже есть.',minTotal:n=>`Не меньше, чем сейчас на руках: ${n}.`,
  delStudent:'Удалить ученика',confirmDelStudent:'Удалить ученика «%s» из списка?',hasDebt:'Сначала ученик должен вернуть книги.',
  summary:'Сводка по классу',sumBook:'Учебник или книга',sumGiven:'Выдано',sumBack:'Сдано',sumOut:'На руках',sumEmpty:'Этому классу пока ничего не выдавали.',
  stockAdd:'Добавить в фонд',stTitle:'Название',stTitleHint:'Например: Әліппе — или выберите книгу из каталога',stKind:'Что это',kBook:'Книга',kTextbook:'Учебник',stTotal:'Сколько экземпляров',stAdded:n=>`Добавлено. Всего экземпляров: ${n}.`,
  stEmpty:'В фонде пока пусто. Впишите книги и учебники и сколько экземпляров каждой есть в библиотеке.',
  stCols:['Название','Всего','На руках','В библиотеке',''],delStock:'Убрать из фонда',confirmDelStock:'Убрать «%s» из фонда?',stockOut:'Сначала все экземпляры должны вернуться в библиотеку.',
  since:d=>`с ${d}`,old:'больше месяца',
  failLoad:'Журнал выдачи ещё не подключён: в Supabase нужно ещё раз запустить файл supabase/schema.sql (он добавит раздел 9).',fail:'Не получилось сохранить. Попробуйте ещё раз.',
  needNames:'Впишите хотя бы одного ученика.',needTitle:'Впишите название.',saved:'Сохранено',
  privacy:'Списки учеников и долги видит только библиотекарь.'},
kk:{tab:'Кітап беру',lead:'Қай оқушы қандай кітап алды. Кітап берілсе — ол оқушыға қарыз болып жазылады, ал қорда біреуге азаяды. Оқушы қайтарса — «Қайтарды» батырмасын басыңыз, кітап қайтадан қорда.',
  sTotal:'Қордағы дана',sOut:'Оқушылардың қолында',sIn:'Қазір кітапханада',sDebtors:'Қарызы бар оқушылар',
  vClasses:'Сыныптар мен оқушылар',vStock:'Қор: неше дана',vDebtors:'Барлық қарыздар',debtLead:'Қолында кітабы бар барлық оқушылар — алдымен кітапты ең ұзақ ұстағандар.',debtTb:'Оқулықтарды да көрсету',debtNone:'Қарыз жоқ — барлық кітап кітапханада.',debtOpen:'Сыныпты ашу',
  noClasses:'Әзірге сынып жоқ. Сынып қосып, оқушыларды жазыңыз.',newClass:'Жаңа сынып',cGrade:'Сынып',cLetter:'Әрпі',cNames:'Оқушылар — әрқайсысы жаңа жолдан',cAdd:'Сынып қосу',
  classTitle:(g,l)=>l?`${g} «${l}» сынып`:`${g} сынып`,
  nStudents:n=>`${n} оқушы`,onHands:n=>`қолында ${n} кітап`,
  addStudents:'Оқушы қосу',addStudentsBtn:'Қосу',
  issueAll:'Бүкіл сыныпқа беру',issueAllHint:'Бұл кітабы әлі жоқ әр оқушыға бір данадан беріледі — оқулық беру бланкісіндегідей.',issueAllBtn:'Сыныпқа беру',
  pickPh:'Кітаптың не оқулықтың атауын жаза бастаңыз…',pickAdd:'Қосу',pickHint:'Бірнеше кітапты қатарынан таңдауға болады. Кітап қорда әлі жоқ болса, қорға өзі қосылады.',pickNone:'Кемінде бір кітап таңдаңыз: атауын жазып, «Қосу» батырмасын басыңыз.',askTotal:t=>`«${t}» кітабы қорда әлі жоқ. Кітапханада неше дана бар?`,issuedMany:(n,s)=>`Берілген кітаптар: ${n} — ${s}`,stockEmptyNote:'Қорда әзірге кітап жоқ. Оларды «Қор» бөлімінде қосыңыз — немесе беру кезінде атауын жазыңыз, кітап қорға өзі қосылады.',left2:n=>`${n} қалды`,notInStock:'қорда жоқ — қосылады',
  find:'Оқушыны табу',issue:'Беру',issueBtn:'Беру',pick:'Қордан кітап таңдаңыз',left:n=>`${n} қалды`,none:'қолда жоқ',qty:'Неше дана',
  noDebt:'Қарызы жоқ',returned:'Қайтарды',returnedToast:(b,s)=>`«${b}» қайтарылды: ${s}. Кітап қайтадан қорда.`,issuedToast:(b,s)=>`«${b}» берілді: ${s}`,
  issuedAllToast:(n,b)=>`«${b}» ${n} оқушыға берілді`,
  notEnough:n=>`Кітапханада тек ${n} қалды.`,allHave:'Сыныптағы барлық оқушыда бұл кітап бар.',minTotal:n=>`Қазір қолдағыдан кем болмауы керек: ${n}.`,
  delStudent:'Оқушыны өшіру',confirmDelStudent:'«%s» оқушысын тізімнен өшіру керек пе?',hasDebt:'Алдымен оқушы кітаптарды қайтаруы керек.',
  summary:'Сынып бойынша жиынтық',sumBook:'Оқулық не кітап',sumGiven:'Берілгені',sumBack:'Тапсырғаны',sumOut:'Қолында',sumEmpty:'Бұл сыныпқа әзірге ештеңе берілмеген.',
  stockAdd:'Қорға қосу',stTitle:'Атауы',stTitleHint:'Мысалы: Әліппе — немесе каталогтан кітап таңдаңыз',stKind:'Бұл не',kBook:'Кітап',kTextbook:'Оқулық',stTotal:'Неше дана',stAdded:n=>`Қосылды. Барлығы: ${n} дана.`,
  stEmpty:'Қор әзірге бос. Кітаптар мен оқулықтарды және кітапханада әрқайсысынан неше дана бар екенін жазыңыз.',
  stCols:['Атауы','Барлығы','Қолында','Кітапханада',''],delStock:'Қордан алып тастау',confirmDelStock:'«%s» қордан алынсын ба?',stockOut:'Алдымен барлық дана кітапханаға қайтуы керек.',
  since:d=>`${d} бастап`,old:'бір айдан көп',
  failLoad:'Кітап беру журналы әлі қосылмаған: Supabase-те supabase/schema.sql файлын қайта іске қосу керек (9-бөлім қосылады).',fail:'Сақталмады. Қайталап көріңіз.',
  needNames:'Кемінде бір оқушыны жазыңыз.',needTitle:'Атауын жазыңыз.',saved:'Сақталды',
  privacy:'Оқушылар тізімі мен қарыздарды тек кітапханашы көреді.'},
en:{tab:'Loans',lead:'Which student has which books. Hand a book out and it is recorded as the student’s loan, with one copy fewer in the library. When it comes back, press «Returned» and the copy is back in stock.',
  sTotal:'Copies in stock',sOut:'Out with students',sIn:'In the library now',sDebtors:'Students with loans',
  vClasses:'Classes and students',vStock:'Stock: how many copies',vDebtors:'All loans',debtLead:'Every student who has books out — the longest-kept first.',debtTb:'Show textbooks',debtNone:'No loans — every book is in the library.',debtOpen:'Open class',
  noClasses:'No classes yet. Add a class and type in the students.',newClass:'New class',cGrade:'Grade',cLetter:'Letter',cNames:'Students — one per line',cAdd:'Add class',
  classTitle:(g,l)=>l?`Grade ${g} «${l}»`:`Grade ${g}`,
  nStudents:n=>`${n} student${n===1?'':'s'}`,onHands:n=>`${n} book${n===1?'':'s'} out`,
  addStudents:'Add students',addStudentsBtn:'Add',
  issueAll:'Issue to the whole class',issueAllHint:'Every student in the class who does not have this book yet gets one copy — like the textbook issue sheet.',issueAllBtn:'Issue to class',
  pickPh:'Start typing a book or textbook title…',pickAdd:'Add',pickHint:'You can pick several books in a row. A book that is not in the stock yet is added to it automatically.',pickNone:'Pick at least one book: type its title and press «Add».',askTotal:t=>`«${t}» is not in the stock yet. How many copies does the library have?`,issuedMany:(n,s)=>`Books issued: ${n} — ${s}`,stockEmptyNote:'The stock is empty. Add books in the «Stock» tab — or just type a title when issuing, and the book is added to the stock automatically.',left2:n=>`${n} left`,notInStock:'not in stock — will be added',
  find:'Find a student',issue:'Issue',issueBtn:'Issue',pick:'Pick a book from the stock',left:n=>`${n} left`,none:'none left',qty:'How many copies',
  noDebt:'No loans',returned:'Returned',returnedToast:(b,s)=>`«${b}» returned by ${s}. The copy is back in stock.`,issuedToast:(b,s)=>`«${b}» issued to ${s}`,
  issuedAllToast:(n,b)=>`«${b}» issued to ${n} student${n===1?'':'s'}`,
  notEnough:n=>`Only ${n} left in the library.`,allHave:'Every student in the class already has this book.',minTotal:n=>`Cannot be less than the copies out now: ${n}.`,
  delStudent:'Remove student',confirmDelStudent:'Remove «%s» from the list?',hasDebt:'The student has to return the books first.',
  summary:'Class summary',sumBook:'Textbook or book',sumGiven:'Issued',sumBack:'Returned',sumOut:'Out',sumEmpty:'Nothing has been issued to this class yet.',
  stockAdd:'Add to stock',stTitle:'Title',stTitleHint:'E.g. Әліппе — or pick a book from the catalog',stKind:'Type',kBook:'Book',kTextbook:'Textbook',stTotal:'Number of copies',stAdded:n=>`Added. Copies in total: ${n}.`,
  stEmpty:'The stock is empty. Type in the books and textbooks and how many copies of each the library has.',
  stCols:['Title','Total','Out','In the library',''],delStock:'Remove from stock',confirmDelStock:'Remove «%s» from the stock?',stockOut:'All copies have to be back in the library first.',
  since:d=>`since ${d}`,old:'over a month',
  failLoad:'Loans are not connected yet: run supabase/schema.sql again in Supabase (it adds section 9).',fail:'Could not save. Please try again.',
  needNames:'Type in at least one student.',needTitle:'Type in a title.',saved:'Saved',
  privacy:'Only the librarian can see student lists and loans.'}};
const ln=(k,...x)=>{const v=(LN[lang]||LN.ru)[k]??LN.ru[k];return typeof v==='function'?v(...x):v;};
const lnToday=()=>{const z=new Date();return new Date(z-z.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
const lnDate=d=>String(d||'').slice(0,10).split('-').reverse().join('.');
const lnDays=d=>(Date.now()-new Date(String(d).slice(0,10)+'T00:00:00'))/864e5;
const Loans={students:[],stock:[],loans:[],
  async load(){
    const r=await Promise.all(['lib_students','lib_stock','lib_loans'].map(tb=>Account.sb.from(tb).select('*')));
    const bad=r.find(x=>x.error);if(bad)throw bad.error;
    [this.students,this.stock,this.loans]=r.map(x=>x.data||[]);
  },
  open(){return this.loans.filter(l=>!l.returned_at);},
  outOf(id){return this.loans.filter(l=>l.stock_id===id&&!l.returned_at).length;},
  avail(s){return Math.max(0,(+s.total||0)-this.outOf(s.id));},
  item(id){return this.stock.find(s=>s.id===id);},
  student(id){return this.students.find(s=>s.id===id);},
  classes(){const m=new Map();this.students.forEach(s=>{const k=s.grade+'|'+(s.class_letter||'');if(!m.has(k))m.set(k,{key:k,grade:s.grade,letter:s.class_letter||'',students:[]});m.get(k).students.push(s);});
    return [...m.values()].sort((x,y)=>x.grade-y.grade||x.letter.localeCompare(y.letter));}
};
const lnTitle=s=>s?((s.book_id&&byId[s.book_id]?.title)||s.title||'—'):'—';
let lnView='classes',lnClass='',lnQuery='',lnOpen='',lnForm='',lnNewClass=false;
async function admLoans(body){
  body.innerHTML=`<p class="adm-count">…</p>`;
  try{await Loans.load();}catch(e){console.warn('loans',e);body.innerHTML=`<p class="ln-note">${esc(ln('failLoad'))}</p>`;return;}
  lnDraw(body);
}
function lnDraw(body){
  const st=Loans.stock,open=Loans.open();
  const stat=(n,l,cls)=>`<div class="ln-stat ${cls}"><b>${n}</b><span>${esc(l)}</span></div>`;
  body.innerHTML=`<p class="ln-lead">${esc(ln('lead'))}</p>
    <div class="ln-stats">${stat(st.reduce((n,s)=>n+(+s.total||0),0),ln('sTotal'),'is-total')}${stat(open.length,ln('sOut'),'is-out')}${stat(st.reduce((n,s)=>n+Loans.avail(s),0),ln('sIn'),'is-in')}${stat(new Set(open.map(l=>l.student_id)).size,ln('sDebtors'),'is-debt')}</div>
    <div class="ln-seg">${['classes','debtors','stock'].map(v=>`<button type="button" data-ln-view="${v}" class="${lnView===v?'is-on':''}" aria-pressed="${lnView===v}">${icon(v==='classes'?'user':v==='debtors'?'clock':'stack')}<span>${esc(ln(v==='classes'?'vClasses':v==='debtors'?'vDebtors':'vStock'))}</span></button>`).join('')}</div>
    <div class="ln-main"></div>
    <p class="ln-privacy">${icon('user')}<span>${esc(ln('privacy'))}</span></p>`;
  const main=$('.ln-main',body);
  if(lnView==='stock')lnStockView(main);else if(lnView==='debtors')lnDebtorsView(main);else lnClassesView(main);
  lnFilter(body);
  body.onclick=e=>lnClick(e,body);
  body.onsubmit=e=>lnSubmit(e,body);
  body.onchange=e=>lnChange(e,body);
  body.oninput=e=>{if(e.target.id==='lnFind'){lnQuery=e.target.value;lnFilter(body);}};
  body.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('.ln-issue [name=q]')){e.preventDefault();e.target.closest('form').querySelector('[data-ln-pick]').click();}};
}
function lnFilter(body){const q=norm(lnQuery);$$('.ln-st',body).forEach(li=>{li.hidden=!!q&&!li.dataset.name.includes(q);});}
let lnPicked=[];
function lnPickList(){const inStock=new Set(Loans.stock.map(k=>norm(lnTitle(k))));
  return `<datalist id="lnPickList">${Loans.stock.slice().sort((x,y)=>lnTitle(x).localeCompare(lnTitle(y))).map(k=>`<option value="${esc(lnTitle(k))}">${esc(ln('left2',Loans.avail(k)))}</option>`).join('')}${ALL.filter(b=>b.kind==='school'&&!inStock.has(norm(b.title))).map(b=>`<option value="${esc(b.title)}">${esc(ln('notInStock'))}</option>`).join('')}</datalist>`;}
async function lnStockFor(title){title=String(title||'').trim().replace(/\s+/g,' ').slice(0,200);if(!title)return null;
  const ex=Loans.stock.find(k=>norm(lnTitle(k))===norm(title));if(ex)return ex;
  const ans=prompt(ln('askTotal',title),'1');if(ans===null)return null;const total=Math.max(1,Math.min(100000,Math.round(+ans)||1));
  const b=ALL.find(x=>x.kind==='school'&&norm(x.title)===norm(title));
  const res=await Account.sb.from('lib_stock').insert({title:b?b.title:title,book_id:b?b.id:null,kind:b?'book':'textbook',total}).select();if(res.error)throw res.error;
  Loans.stock.push(...(res.data||[]));return Loans.stock[Loans.stock.length-1];}
function lnPickedHTML(){return lnPicked.map((t,i)=>`<span class="ln-chip">${esc(t)}<button type="button" data-ln-unpick="${i}" aria-label="×">${icon('close')}</button></span>`).join('');}
function lnOptions(){
  return Loans.stock.slice().sort((x,y)=>lnTitle(x).localeCompare(lnTitle(y))).map(s=>{const n=Loans.avail(s);
    return `<option value="${s.id}"${n?'':' disabled'}>${esc(lnTitle(s))} — ${esc(n?ln('left',n):ln('none'))}</option>`;}).join('');
}
function lnDebtChip(l){const k=Loans.item(l.stock_id);const old=k&&k.kind!=='textbook'&&lnDays(l.issued_at)>30;
  return `<span class="ln-debt${old?' is-old':''}">${icon(k?.kind==='textbook'?'cap':'book')}<span class="ln-debt-t">${esc(lnTitle(k))}<small>${esc(ln('since',lnDate(l.issued_at)))}${old?` · ${esc(ln('old'))}`:''}</small></span><button type="button" class="ln-ret" data-ln-ret="${l.id}">${icon('check')}<span>${esc(ln('returned'))}</span></button></span>`;}
let lnDebtTb=false;
function lnDebtorsView(main){
  const open=Loans.open().filter(l=>lnDebtTb||Loans.item(l.stock_id)?.kind!=='textbook');
  const by=new Map();open.forEach(l=>{if(!by.has(l.student_id))by.set(l.student_id,[]);by.get(l.student_id).push(l);});
  const rows=[...by.entries()].map(([id,ls])=>({s:Loans.student(id),ls:ls.sort((x,y)=>String(x.issued_at).localeCompare(String(y.issued_at)))})).filter(r=>r.s).sort((x,y)=>String(x.ls[0].issued_at).localeCompare(String(y.ls[0].issued_at)));
  main.innerHTML=`<section class="ln-panel"><div class="ln-head"><div><h3>${esc(ln('vDebtors'))}</h3><p>${esc(ln('debtLead'))}</p></div><label class="ln-check"><input type="checkbox" data-ln-debttb ${lnDebtTb?'checked':''}> ${esc(ln('debtTb'))}</label></div>
    ${rows.length?`<ol class="ln-list">${rows.map((r,i)=>`<li class="ln-st has-debt"><span class="ln-num">${i+1}</span><div class="ln-st-main"><div class="ln-st-top"><b>${esc(r.s.full_name)}</b><button type="button" class="ln-cls-chip" data-ln-class="${r.s.grade}|${esc(r.s.class_letter||'')}" data-ln-goclass title="${esc(ln('debtOpen'))}">${r.s.grade}${r.s.class_letter?` «${esc(r.s.class_letter)}»`:''}</button><i class="ln-count">${r.ls.length}</i></div><div class="ln-debts">${r.ls.map(lnDebtChip).join('')}</div></div></li>`).join('')}</ol>`:`<p class="ln-empty">${esc(ln('debtNone'))}</p>`}</section>`;
}
function lnClassesView(main){
  const cls=Loans.classes();
  if(!cls.some(c=>c.key===lnClass))lnClass=cls[0]?.key||'';
  const open=Loans.open();
  const cur=cls.find(c=>c.key===lnClass);
  const chip=c=>{const ids=new Set(c.students.map(s=>s.id));const n=open.filter(l=>ids.has(l.student_id)).length;
    return `<button type="button" class="ln-class${c.key===lnClass&&!lnNewClass?' is-on':''}" data-ln-class="${esc(c.key)}"><b>${c.grade}${c.letter?` «${esc(c.letter)}»`:''}</b><small>${esc(ln('nStudents',c.students.length))}</small>${n?`<i title="${esc(ln('sOut'))}">${n}</i>`:''}</button>`;};
  main.innerHTML=`<div class="ln-classes">
      <aside class="ln-side">${cls.map(chip).join('')}<button type="button" class="ln-class is-add${lnNewClass||!cur?' is-on':''}" data-ln="newclass">${icon('plus')}<span>${esc(ln('newClass'))}</span></button></aside>
      <section class="ln-panel">${lnNewClass||!cur?lnNewClassForm(!cur):lnClassPanel(cur)}</section></div>`;
}
function lnNewClassForm(first){
  return `<form class="ln-form" data-ln-form="newclass">
    ${first?`<p class="ln-empty">${esc(ln('noClasses'))}</p>`:`<h3>${esc(ln('newClass'))}</h3>`}
    <div class="ln-row"><label>${esc(ln('cGrade'))}<select name="grade">${Array.from({length:11},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></label>
      <label>${esc(ln('cLetter'))}<input name="letter" maxlength="3" placeholder="А" autocomplete="off"></label></div>
    <label>${esc(ln('cNames'))}<textarea name="names" rows="8"></textarea></label>
    <div class="ln-actions"><button class="btn btn-primary" type="submit">${icon('plus')}<span>${esc(ln('cAdd'))}</span></button>${first?'':`<button type="button" class="btn btn-quiet" data-ln="cancelclass">${esc(a('cancel'))}</button>`}</div></form>`;
}
function lnClassPanel(c){
  const open=Loans.open(),ids=new Set(c.students.map(s=>s.id));
  const opts=lnOptions();
  const students=c.students.slice().sort((x,y)=>x.full_name.localeCompare(y.full_name,'ru'));
  const debt=l=>{const k=Loans.item(l.stock_id);const old=k&&k.kind!=='textbook'&&lnDays(l.issued_at)>30;
    return `<span class="ln-debt${old?' is-old':''}">${icon(k?.kind==='textbook'?'cap':'book')}<span class="ln-debt-t">${esc(lnTitle(k))}<small>${esc(ln('since',lnDate(l.issued_at)))}${old?` · ${esc(ln('old'))}`:''}</small></span><button type="button" class="ln-ret" data-ln-ret="${l.id}">${icon('check')}<span>${esc(ln('returned'))}</span></button></span>`;};
  const row=(s,i)=>{const mine=open.filter(l=>l.student_id===s.id).sort((x,y)=>String(x.issued_at).localeCompare(String(y.issued_at)));
    return `<li class="ln-st${mine.length?' has-debt':''}" data-name="${esc(norm(s.full_name))}">
      <span class="ln-num">${i+1}</span>
      <div class="ln-st-main"><div class="ln-st-top"><b>${esc(s.full_name)}</b>${mine.length?`<i class="ln-count">${mine.length}</i>`:''}</div>
        <div class="ln-debts">${mine.length?mine.map(debt).join(''):`<span class="ln-ok">${esc(ln('noDebt'))}</span>`}</div>
        ${lnOpen===s.id?`<form class="ln-issue" data-ln-form="issue" data-student="${s.id}"><div class="ln-pick"><input name="q" list="lnPickList" placeholder="${esc(ln('pickPh'))}" autocomplete="off"><button type="button" class="btn btn-quiet btn-sm" data-ln-pick>${icon('plus')}<span>${esc(ln('pickAdd'))}</span></button></div><div class="ln-picked">${lnPickedHTML()}</div><p class="ln-hint">${esc(ln('pickHint'))}</p><div class="ln-actions"><button class="btn btn-primary btn-sm" type="submit">${icon('check')}<span>${esc(ln('issueBtn'))}${lnPicked.length?` (${lnPicked.length})`:''}</span></button><button type="button" class="btn btn-quiet btn-sm" data-ln="closeissue">${esc(a('cancel'))}</button></div></form>`:''}
      </div>
      <div class="ln-st-act"><button type="button" class="btn btn-quiet btn-sm" data-ln-issue="${s.id}">${icon('plus')}<span>${esc(ln('issue'))}</span></button><button type="button" class="icon-btn ln-del" data-ln-delst="${s.id}" title="${esc(ln('delStudent'))}" aria-label="${esc(ln('delStudent'))}">${icon('close')}</button></div></li>`;};
  const sum=new Map();Loans.loans.filter(l=>ids.has(l.student_id)).forEach(l=>{const r=sum.get(l.stock_id)||{g:0,b:0};r.g++;if(l.returned_at)r.b++;sum.set(l.stock_id,r);});
  const sumRows=[...sum.entries()].map(([id,r])=>({k:Loans.item(id),...r})).sort((x,y)=>lnTitle(x.k).localeCompare(lnTitle(y.k)));
  const classOut=open.filter(l=>ids.has(l.student_id)).length;
  return `<header class="ln-head"><div><h3>${esc(ln('classTitle',c.grade,c.letter))}</h3><p>${esc(ln('nStudents',c.students.length))} · ${esc(ln('onHands',classOut))}</p></div>
      <div class="ln-head-act"><button type="button" class="btn btn-quiet btn-sm" data-ln="addst">${icon('plus')}<span>${esc(ln('addStudents'))}</span></button><button type="button" class="btn btn-primary btn-sm" data-ln="issueall">${icon('stack')}<span>${esc(ln('issueAll'))}</span></button></div></header>
    ${lnForm==='issueall'?`<form class="ln-form is-inline" data-ln-form="issueall"><p>${esc(ln('issueAllHint'))}</p><div class="ln-row"><input name="q" list="lnPickList" placeholder="${esc(ln('pickPh'))}" autocomplete="off" required><button class="btn btn-primary btn-sm" type="submit">${esc(ln('issueAllBtn'))}</button><button type="button" class="btn btn-quiet btn-sm" data-ln="closeform">${esc(a('cancel'))}</button></div></form>`:''}
    ${lnForm==='addst'?`<form class="ln-form is-inline" data-ln-form="addst"><label>${esc(ln('cNames'))}<textarea name="names" rows="5"></textarea></label><div class="ln-actions"><button class="btn btn-primary btn-sm" type="submit">${esc(ln('addStudentsBtn'))}</button><button type="button" class="btn btn-quiet btn-sm" data-ln="closeform">${esc(a('cancel'))}</button></div></form>`:''}
    ${lnPickList()}${Loans.stock.length?'':`<p class="ln-note">${esc(ln('stockEmptyNote'))}</p>`}
    <label class="adm-search ln-find">${icon('search')}<input type="search" id="lnFind" placeholder="${esc(ln('find'))}" value="${esc(lnQuery)}" autocomplete="off"></label>
    <ol class="ln-list">${students.map(row).join('')}</ol>
    <details class="ln-sum" open><summary>${esc(ln('summary'))}</summary>${sumRows.length?`<div class="ln-table-wrap"><table class="ln-table"><thead><tr><th>${esc(ln('sumBook'))}</th><th>${esc(ln('sumGiven'))}</th><th>${esc(ln('sumBack'))}</th><th>${esc(ln('sumOut'))}</th></tr></thead><tbody>${sumRows.map(r=>`<tr><td>${esc(lnTitle(r.k))}</td><td>${r.g}</td><td>${r.b}</td><td><b>${r.g-r.b}</b></td></tr>`).join('')}</tbody></table></div>`:`<p class="ln-empty">${esc(ln('sumEmpty'))}</p>`}</details>`;
}
function lnStockView(main){
  const rows=Loans.stock.slice().sort((x,y)=>(x.kind===y.kind?0:x.kind==='textbook'?-1:1)||lnTitle(x).localeCompare(lnTitle(y)));
  main.innerHTML=`<form class="ln-form ln-stock-add" data-ln-form="stock"><h3>${esc(ln('stockAdd'))}</h3>
      <div class="ln-row"><label class="is-grow">${esc(ln('stTitle'))}<input name="title" list="lnBooks" required maxlength="200" placeholder="${esc(ln('stTitleHint'))}" autocomplete="off"></label>
        <label>${esc(ln('stKind'))}<select name="kind"><option value="textbook">${esc(ln('kTextbook'))}</option><option value="book">${esc(ln('kBook'))}</option></select></label>
        <label>${esc(ln('stTotal'))}<input type="number" name="total" min="1" max="100000" value="1" required></label>
        <button class="btn btn-primary" type="submit">${icon('plus')}<span>${esc(ln('stockAdd'))}</span></button></div>
      <datalist id="lnBooks">${ALL.filter(b=>b.kind==='school').map(b=>`<option value="${esc(b.title)}">${esc(b.author||'')}</option>`).join('')}</datalist></form>
    ${rows.length?`<div class="ln-table-wrap"><table class="ln-table ln-stock"><thead><tr>${ln('stCols').map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(s=>{const out=Loans.outOf(s.id),av=Loans.avail(s);
      return `<tr><td><span class="ln-title">${icon(s.kind==='textbook'?'cap':'book')}<b>${esc(lnTitle(s))}</b></span></td><td><input type="number" class="ln-total" data-ln-total="${s.id}" min="${out}" max="100000" value="${+s.total||0}" aria-label="${esc(ln('stTotal'))}"></td><td>${out}</td><td><b class="ln-avail${av?'':' is-zero'}">${av}</b></td><td><button type="button" class="icon-btn ln-del" data-ln-delstock="${s.id}" title="${esc(ln('delStock'))}" aria-label="${esc(ln('delStock'))}">${icon('close')}</button></td></tr>`;}).join('')}</tbody></table></div>`:`<p class="ln-empty">${esc(ln('stEmpty'))}</p>`}`;
}
async function lnClick(e,body){
  const g=s=>e.target.closest(s);let x;
  if((x=g('[data-ln-view]'))){lnView=x.dataset.lnView;lnOpen='';lnForm='';return lnDraw(body);}
  if((x=g('[data-ln-class]'))){if(x.hasAttribute('data-ln-goclass'))lnView='classes';lnClass=x.dataset.lnClass;lnNewClass=false;lnForm='';lnOpen='';lnQuery='';return lnDraw(body);}
  if((x=g('[data-ln]'))){const k=x.dataset.ln;
    if(k==='newclass')lnNewClass=true;else if(k==='cancelclass')lnNewClass=false;
    else if(k==='issueall'||k==='addst')lnForm=lnForm===k?'':k;else if(k==='closeform')lnForm='';else if(k==='closeissue')lnOpen='';
    lnDraw(body);$('.ln-panel form select, .ln-panel form textarea',body)?.focus();return;}
  if((x=g('[data-ln-pick]'))){const inp=x.closest('form').querySelector('[name=q]');const v=inp.value.trim();if(v&&!lnPicked.some(t=>norm(t)===norm(v)))lnPicked.push(v);lnDraw(body);$('.ln-issue [name=q]',body)?.focus();return;}
  if((x=g('[data-ln-unpick]'))){lnPicked.splice(+x.dataset.lnUnpick,1);lnDraw(body);return;}
  if((x=g('[data-ln-issue]'))){lnPicked=[];lnOpen=lnOpen===x.dataset.lnIssue?'':x.dataset.lnIssue;lnDraw(body);$('.ln-issue select',body)?.focus();return;}
  if((x=g('[data-ln-ret]'))){const l=Loans.loans.find(y=>y.id===x.dataset.lnRet);if(!l)return;x.disabled=true;const d=lnToday();
    const res=await Account.sb.from('lib_loans').update({returned_at:d}).eq('id',l.id);if(res.error){toast(ln('fail'));x.disabled=false;return;}
    l.returned_at=d;toast(ln('returnedToast',lnTitle(Loans.item(l.stock_id)),Loans.student(l.student_id)?.full_name||''));return lnDraw(body);}
  if((x=g('[data-ln-delst]'))){const s=Loans.student(x.dataset.lnDelst);if(!s)return;
    if(Loans.open().some(l=>l.student_id===s.id)){toast(ln('hasDebt'));return;}
    if(!confirm(ln('confirmDelStudent').replace('%s',s.full_name)))return;
    const res=await Account.sb.from('lib_students').delete().eq('id',s.id);if(res.error){toast(ln('fail'));return;}
    Loans.students=Loans.students.filter(y=>y.id!==s.id);Loans.loans=Loans.loans.filter(l=>l.student_id!==s.id);return lnDraw(body);}
  if((x=g('[data-ln-delstock]'))){const s=Loans.item(x.dataset.lnDelstock);if(!s)return;
    if(Loans.outOf(s.id)){toast(ln('stockOut'));return;}
    if(!confirm(ln('confirmDelStock').replace('%s',lnTitle(s))))return;
    const res=await Account.sb.from('lib_stock').delete().eq('id',s.id);if(res.error){toast(ln('fail'));return;}
    Loans.stock=Loans.stock.filter(y=>y.id!==s.id);Loans.loans=Loans.loans.filter(l=>l.stock_id!==s.id);return lnDraw(body);}
}
async function lnChange(e,body){
  if(e.target.matches('[data-ln-debttb]')){lnDebtTb=e.target.checked;return lnDraw(body);}
  const i=e.target.closest('[data-ln-total]');if(!i)return;const s=Loans.item(i.dataset.lnTotal);if(!s)return;
  const out=Loans.outOf(s.id),v=Math.round(+i.value);
  if(!(v>=out)||v>100000){toast(ln('minTotal',out));i.value=+s.total||0;return;}
  const res=await Account.sb.from('lib_stock').update({total:v}).eq('id',s.id);if(res.error){toast(ln('fail'));i.value=+s.total||0;return;}
  s.total=v;toast(ln('saved'));lnDraw(body);
}
async function lnSubmit(e,body){
  const f=e.target.closest('[data-ln-form]');if(!f)return;e.preventDefault();
  const kind=f.dataset.lnForm,fd=new FormData(f),sb=Account.sb,btn=f.querySelector('[type=submit]');
  const stop=m=>{if(m)toast(m);if(btn)btn.disabled=false;};
  if(btn)btn.disabled=true;
  try{
    if(kind==='newclass'||kind==='addst'){
      const names=String(fd.get('names')||'').split(/\n+/).map(s=>s.trim().replace(/\s+/g,' ').slice(0,120)).filter(Boolean).slice(0,60);
      if(!names.length)return stop(ln('needNames'));
      let grade,letter;
      if(kind==='newclass'){grade=Math.max(1,Math.min(11,+fd.get('grade')||1));letter=String(fd.get('letter')||'').trim().toLocaleUpperCase('ru').slice(0,3);}
      else{const c=Loans.classes().find(c=>c.key===lnClass);if(!c)return stop();grade=c.grade;letter=c.letter;}
      const res=await sb.from('lib_students').insert(names.map(n=>({grade,class_letter:letter,full_name:n}))).select();if(res.error)throw res.error;
      Loans.students.push(...(res.data||[]));lnClass=grade+'|'+letter;lnNewClass=false;lnForm='';toast(ln('saved'));return lnDraw(body);
    }
    if(kind==='issue'){
      const typed=String(fd.get('q')||'').trim();if(typed&&!lnPicked.some(t=>norm(t)===norm(typed)))lnPicked.push(typed);
      if(!lnPicked.length)return stop(ln('pickNone'));
      const sid=f.dataset.student,d=lnToday(),rows=[],names=[];
      for(const title of lnPicked){const k=await lnStockFor(title);if(!k)return stop();if(Loans.avail(k)<1+rows.filter(r=>r.stock_id===k.id).length)return stop(`«${lnTitle(k)}»: ${ln('notEnough',Loans.avail(k))}`);rows.push({student_id:sid,stock_id:k.id,issued_at:d});names.push(lnTitle(k));}
      const res=await sb.from('lib_loans').insert(rows).select();if(res.error)throw res.error;Loans.loans.push(...(res.data||[]));
      toast(rows.length===1?ln('issuedToast',names[0],Loans.student(sid)?.full_name||''):ln('issuedMany',rows.length,Loans.student(sid)?.full_name||''));
      lnPicked=[];lnOpen='';return lnDraw(body);
    }
    if(kind==='issueall'){
      const k=await lnStockFor(fd.get('q'));if(!k)return stop(ln('pickNone'));
      let who;
      {const c=Loans.classes().find(c=>c.key===lnClass);if(!c)return stop();const open=Loans.open();
        who=c.students.filter(s=>!open.some(l=>l.student_id===s.id&&l.stock_id===k.id)).map(s=>s.id);if(!who.length)return stop(ln('allHave'));}
      const av=Loans.avail(k);if(who.length>av)return stop(ln('notEnough',av));
      const d=lnToday();
      const res=await sb.from('lib_loans').insert(who.map(id=>({student_id:id,stock_id:k.id,issued_at:d}))).select();if(res.error)throw res.error;
      Loans.loans.push(...(res.data||[]));
      toast(ln('issuedAllToast',who.length,lnTitle(k)));
      lnOpen='';lnForm='';return lnDraw(body);
    }
    if(kind==='stock'){
      const title=String(fd.get('title')||'').trim().replace(/\s+/g,' ').slice(0,200);if(!title)return stop(ln('needTitle'));
      const total=Math.max(1,Math.min(100000,Math.round(+fd.get('total')||1)));
      const ex=Loans.stock.find(s=>norm(lnTitle(s))===norm(title));
      if(ex){const v=(+ex.total||0)+total;const res=await sb.from('lib_stock').update({total:v}).eq('id',ex.id);if(res.error)throw res.error;ex.total=v;toast(ln('stAdded',v));}
      else{const b=ALL.find(b=>b.kind==='school'&&norm(b.title)===norm(title));
        const res=await sb.from('lib_stock').insert({title:b?b.title:title,book_id:b?b.id:null,kind:fd.get('kind')==='book'||b?'book':'textbook',total}).select();if(res.error)throw res.error;
        Loans.stock.push(...(res.data||[]));toast(ln('stAdded',total));}
      return lnDraw(body);
    }
  }catch(err){console.warn('loans',err);stop(ln('fail'));}
}

/* ================================================================== WORK DIARY («Мектеп кітапханасының жұмыс күнделігі», librarian only)
   The school's paper diary in electronic form, with the same three sections:
   1) readers and visits by day, 2) issues by day (type, content, language), 3) events.
   The site counts «Барлығы», the month total, «Айдың басына қарай» (school year so far, before this month) and «Жыл басынан бері».
   «Журналдан толтыру» fills section 2 from «Выдача книг» (textbooks are left out, as the diary rules say).
   Table lib_diary (supabase/schema.sql, section 10): id 'readers:2026-12-05' / 'issues:…' / 'event:<random>', kind, day, data. */
const DY_R=[ // section 1 columns (after «Барлық оқырмандар», which the site adds up)
  {k:'rereg',kk:'Формуляр бойынша (қайта тіркеуден өткен)',ru:'По формуляру (перерегистрация)',en:'Re-registered'},
  {k:'new',kk:'Жаңа оқырмандар саны',ru:'Новые читатели',en:'New readers'},
  {k:'g14',kk:'1–4 сыныптар',ru:'1–4 классы',en:'Grades 1–4',sum:1},
  {k:'g58',kk:'5–8 сыныптар',ru:'5–8 классы',en:'Grades 5–8',sum:1},
  {k:'g911',kk:'9–11 сыныптар',ru:'9–11 классы',en:'Grades 9–11',sum:1},
  {k:'teach',kk:'Ұстаздар',ru:'Учителя',en:'Teachers',sum:1},
  {k:'other',kk:'Басқалары',ru:'Другие',en:'Others',sum:1},
  {k:'visits',kk:'Келушілер саны',ru:'Посещений',en:'Visits'},
  {k:'oral',kk:'Анықтама: ауызша',ru:'Справки устные',en:'Oral enquiries'},
  {k:'written',kk:'Анықтама: жазбаша',ru:'Справки письменные',en:'Written enquiries'}];
const DY_I=[ // section 2 columns (after «Барлығы» = books + electronic + periodicals)
  {k:'books',kk:'Кітаптар',ru:'Книги',en:'Books',sum:1},
  {k:'emedia',kk:'Электронды ақпарат құралдары',ru:'Электронные носители',en:'Electronic media',sum:1},
  {k:'period',kk:'Мерзімді басылымдар',ru:'Периодика',en:'Periodicals',sum:1},
  {k:'nat',kk:'Жаратылыстану',ru:'Естествознание',en:'Natural sciences'},
  {k:'soc',kk:'Саяси-қоғамдық',ru:'Общественно-политическая',en:'Social & political'},
  {k:'ling',kk:'Тіл білімі, әдебиеттану',ru:'Языкознание, литературоведение',en:'Linguistics & literary studies'},
  {k:'fic',kk:'Көркем әдебиет',ru:'Художественная',en:'Fiction'},
  {k:'psy',kk:'Психология, өнер',ru:'Психология, искусство',en:'Psychology & arts'},
  {k:'uni',kk:'Әмбебап мазмұнды әдебиет',ru:'Универсальная',en:'General'},
  {k:'lkk',kk:'Қазақ тілінде',ru:'На казахском',en:'In Kazakh'},
  {k:'lru',kk:'Орыс тілінде',ru:'На русском',en:'In Russian'},
  {k:'lfl',kk:'Шет тілінде',ru:'На иностранных',en:'In foreign languages'}];
const DY={
ru:{tab:'Дневник работы',title:'Дневник работы библиотеки',cover:'Мектеп кітапханасының жұмыс күнделігі',
  lead:'Тот же дневник, что библиотека ведёт на бумаге, только на сайте. Впишите цифры за день — итоги за месяц и с начала года сайт считает сам. Страницу можно распечатать.',
  year:y=>`${y}–${y+1} учебный год`,s1:'1. Читатели и посещения',s2:'2. Выдача изданий',s3:'3. Массовая работа',s4:'Правила ведения',
  day:'Число',total1:'Всего читателей',total2:'Всего выдано',note:'Примечание',ofThem:'из них',enq:'Справки',content:'По содержанию',langs:'По языку',given:'Выдано',
  start:'На начало месяца',month:'Всего за месяц',fromYear:'С начала учебного года',
  print:'Распечатать',fill:'Заполнить из журнала выдачи',fillAsk:'Заполнить «Книги», «Художественная» и языки по журналу выдачи за этот месяц? Дни, где в журнале есть выдачи, будут перезаписаны. Учебники не считаются.',
  filled:n=>`Заполнено дней: ${n}`,fillNone:'В журнале выдачи за этот месяц нет книг (учебники не считаются).',
  evAdd:'Добавить мероприятие',evNum:'№',evDate:'Дата',evTitle:'Название и тема мероприятия',evGroup:'С какой группой читателей',evCount:'Участников',evWho:'Ответственный',evNote:'Примечание',
  evEmpty:'В этом месяце мероприятий пока нет.',evDel:'Удалить',evConfirm:'Удалить мероприятие «%s»?',evHint:'Громкие чтения, обзоры, литературные вечера, читательские конференции, беседы, книжные выставки, клубы',
  saved:'Сохранено',fail:'Не получилось сохранить. Попробуйте ещё раз.',failLoad:'Дневник ещё не подключён: в Supabase нужно ещё раз запустить файл supabase/schema.sql (он добавит раздел 10).',
  needTitle:'Впишите название мероприятия.',weekend:'выходной',
  rules:[['Раздел 1. Читатели и посещения',['«Всего читателей» — сколько читателей записано за день; сайт складывает классы, учителей и других.','Каждое посещение считается отдельно, даже если читатель пришёл несколько раз за день.','Выбывшими считаются читатели, которые заявили, что больше не пользуются библиотекой.']],
    ['Раздел 2. Выдача изданий',['Единица учёта: книги и брошюры — экземпляр; журналы — номер; газеты — только подшивки.','Книга, срок которой продлили по просьбе читателя, считается выданной заново.','«Всего» = книги + электронные носители + периодика; разбивки по содержанию и языку — это части того же числа.','Выдача учебников в книговыдачу не входит (кроме пособий для личного пользования: подготовка к экзаменам, дополнительное чтение).']],
    ['Раздел 3. Массовая работа',['Мероприятие записывается сразу после того, как прошло.','Указывайте, с какой группой читателей оно проводилось (возраст), и сколько было участников.','Для выставок отмечайте, какие издания были представлены; если число обслуженных определить нельзя, ставится прочерк.']]]},
kk:{tab:'Жұмыс күнделігі',title:'Кітапхананың жұмыс күнделігі',cover:'Мектеп кітапханасының жұмыс күнделігі',
  lead:'Кітапхана қағазда жүргізетін күнделіктің дәл өзі, тек сайтта. Күндік сандарды жазыңыз — айлық және жыл басынан бергі қорытындыны сайт өзі есептейді. Бетті басып шығаруға болады.',
  year:y=>`${y}–${y+1} оқу жылы`,s1:'1 бөлім. Оқырмандар және келушілер',s2:'2 бөлім. Басылым беру есебі',s3:'3 бөлім. Көпшілік жұмыс',s4:'Күнделік жүргізу ережесі',
  day:'Ай күндері',total1:'Барлық оқырмандар',total2:'Барлығы берілді',note:'Ескерту',ofThem:'Оның ішінде',enq:'Анықтама берілді',content:'Мазмұны бойынша',langs:'Тілі бойынша',given:'Берілді',
  start:'Айдың басына қарай',month:'Ай ішінде барлығы',fromYear:'Жыл басынан бері',
  print:'Басып шығару',fill:'Кітап беру журналынан толтыру',fillAsk:'Осы айдағы «Кітаптар», «Көркем әдебиет» және тілдер бағандарын кітап беру журналы бойынша толтырамыз ба? Журналда беру бар күндер қайта жазылады. Оқулықтар саналмайды.',
  filled:n=>`Толтырылған күндер: ${n}`,fillNone:'Осы айда журналда кітап берілмеген (оқулықтар саналмайды).',
  evAdd:'Шара қосу',evNum:'Рет №',evDate:'Өткізілген күні',evTitle:'Шараның атауы мен тақырыбы',evGroup:'Оқырмандардың қандай тобымен өткізілді',evCount:'Қатысушылар саны',evWho:'Өткізуге жауапты адам',evNote:'Ескерту',
  evEmpty:'Бұл айда әзірге шара жоқ.',evDel:'Өшіру',evConfirm:'«%s» шарасын өшіру керек пе?',evHint:'Дауыстап оқу, библиографиялық шолу, әдеби кештер, оқырман конференциялары, әңгімелер, кітап көрмелері, клубтар',
  saved:'Сақталды',fail:'Сақталмады. Қайталап көріңіз.',failLoad:'Күнделік әлі қосылмаған: Supabase-те supabase/schema.sql файлын қайта іске қосу керек (10-бөлім қосылады).',
  needTitle:'Шараның атауын жазыңыз.',weekend:'демалыс',
  rules:[['1 бөлім. Оқырмандар мен келушілерді есепке алу',['«Барлық оқырмандар» — бір күн ішінде жазылғандардың саны; сайт сыныптарды, ұстаздарды және басқаларды қосады.','Оқырман бір күн ішінде бірнеше рет келсе, әр келуі жеке есептелінеді.','Кітапхананы пайдалануды тоқтатуды мәлімдеген оқырмандар шығарылған болып саналады.']],
    ['2 бөлім. Құжаттарды беру есебі',['Есеп беру бірлігі: кітаптар мен брошюралар — жеке дана; журналдар — нөмірлер; газеттер — тек тігілген материалдар.','Оқырманның өтініші бойынша оқу мерзімі ұзартылған кітаптар жаңадан алынды деп есептелінеді.','«Барлығы» = кітаптар + электронды құралдар + мерзімді басылымдар; мазмұны мен тілі бойынша бөлу — сол санның бөліктері.','Оқу әдебиетін беру кітап беріліміне жатпайды (емтиханға дайындалу, қосымша оқу үшін жеке пайдалануға берілетіндерден басқа).']],
    ['3 бөлім. Бұқаралық жұмысты есепке алу',['Бұқаралық іс-шаралар өткізілген соң бірден күнделікке жазылады.','Оқырмандардың жас ерекшелігін және қатысушылар санын көрсетіңіз.','Көрмелерде ұсынылған ақпарат көздерін атап өтіңіз; қызмет көрсетілгендер санын анықтау мүмкін болмаса, сызық қойылады.']]]},
en:{tab:'Work diary',title:'Library work diary',cover:'Мектеп кітапханасының жұмыс күнделігі',
  lead:'The same diary the library keeps on paper, now on the site. Type in each day’s numbers — the site adds up the month and the school year. The page can be printed.',
  year:y=>`School year ${y}–${y+1}`,s1:'1. Readers and visits',s2:'2. Issues',s3:'3. Events',s4:'How to keep it',
  day:'Day',total1:'All readers',total2:'Issued in total',note:'Note',ofThem:'of them',enq:'Enquiries',content:'By content',langs:'By language',given:'Issued',
  start:'Before this month',month:'Month total',fromYear:'Since the school year began',
  print:'Print',fill:'Fill from the loans journal',fillAsk:'Fill «Books», «Fiction» and the language columns from the loans journal for this month? Days with loans in the journal will be overwritten. Textbooks are not counted.',
  filled:n=>`Days filled: ${n}`,fillNone:'No books were issued in the loans journal this month (textbooks are not counted).',
  evAdd:'Add event',evNum:'No.',evDate:'Date',evTitle:'Event and topic',evGroup:'Which readers',evCount:'Participants',evWho:'Responsible',evNote:'Note',
  evEmpty:'No events this month yet.',evDel:'Delete',evConfirm:'Delete the event «%s»?',evHint:'Reading aloud, reviews, literary evenings, reader conferences, talks, book exhibitions, clubs',
  saved:'Saved',fail:'Could not save. Please try again.',failLoad:'The diary is not connected yet: run supabase/schema.sql again in Supabase (it adds section 10).',
  needTitle:'Type in the event name.',weekend:'day off',
  rules:[['Section 1. Readers and visits',['«All readers» is the number of readers recorded that day; the site adds up the grades, teachers and others.','Every visit counts separately, even if the same reader comes several times a day.','Readers who say they no longer use the library count as left.']],
    ['Section 2. Issues',['Units: books and brochures — copies; magazines — issues; newspapers — bound sets only.','A book whose loan was extended at the reader’s request counts as issued again.','«Total» = books + electronic media + periodicals; content and language are breakdowns of the same number.','Issuing textbooks is not counted (except materials for personal use: exam preparation, extra reading).']],
    ['Section 3. Events',['Record an event right after it takes place.','Say which readers (age group) it was for and how many took part.','For exhibitions, note what was shown; if the number of people served cannot be known, put a dash.']]]}};
const dy=(k,...x)=>{const v=(DY[lang]||DY.ru)[k]??DY.ru[k];return typeof v==='function'?v(...x):v;};
const dyCol=c=>c[lang]||c.ru;
const Diary={rows:[],
  async load(){const r=await Account.sb.from('lib_diary').select('*');if(r.error)throw r.error;this.rows=r.data||[];},
  get(kind,day){return this.rows.find(x=>x.id===kind+':'+day)?.data||{};},
  events(){return this.rows.filter(x=>x.kind==='event');}
};
let dyMonth='',dySec='1',dySaveT={};
const dyPad=n=>String(n).padStart(2,'0');
const dyNum=v=>{const n=Math.round(+v);return Number.isFinite(n)&&n>0?n:0;};
function dyYearStart(ym){const [y,m]=ym.split('-').map(Number);return `${m>=9?y:y-1}-09-01`;}
function dyDays(ym){const [y,m]=ym.split('-').map(Number);const n=new Date(y,m,0).getDate();return Array.from({length:n},(_,i)=>`${ym}-${dyPad(i+1)}`);}
const dyMonthName=ym=>{const [y,m]=ym.split('-').map(Number);const s=new Date(y,m-1,1).toLocaleDateString(lang==='kk'?'kk-KZ':lang==='en'?'en-GB':'ru-RU',{month:'long',year:'numeric'});return s.charAt(0).toUpperCase()+s.slice(1);};
async function admDiary(body){
  if(!dyMonth)dyMonth=lnToday().slice(0,7);
  body.innerHTML=`<p class="adm-count">…</p>`;
  try{await Diary.load();}catch(e){console.warn('diary',e);body.innerHTML=`<p class="ln-note">${esc(dy('failLoad'))}</p>`;return;}
  dyDraw(body);
}
function dySum(kind,days,cols){const tot={};cols.forEach(c=>tot[c.k]=0);days.forEach(d=>{const r=Diary.get(kind,d);cols.forEach(c=>tot[c.k]+=dyNum(r[c.k]));});return tot;}
function dyTotal(cols,r){return cols.filter(c=>c.sum).reduce((n,c)=>n+dyNum(r[c.k]),0);}
function dyDraw(body){
  const ym=dyMonth,y0=+dyYearStart(ym).slice(0,4);
  body.innerHTML=`<div class="dy">
    <header class="dy-cover"><img src="assets/emblem-69.jpg" alt=""><div><small>${esc(L(META.school?.name)||'')}</small><b>${esc(dy('cover'))}</b><span>${esc(dy('year',y0))}</span></div></header>
    <p class="ln-lead dy-noprint">${esc(dy('lead'))}</p>
    <div class="dy-bar dy-noprint">
      <div class="dy-month"><button type="button" class="icon-btn" data-dy-month="-1" aria-label="‹">${icon('chev-left')}</button><b>${esc(dyMonthName(ym))}</b><button type="button" class="icon-btn" data-dy-month="1" aria-label="›">${icon('chev-right')}</button></div>
      <button type="button" class="btn btn-quiet btn-sm" data-dy-print>${icon('stack')}<span>${esc(dy('print'))}</span></button>
    </div>
    <div class="ln-seg dy-noprint">${['1','2','3','4'].map(s=>`<button type="button" data-dy-sec="${s}" class="${dySec===s?'is-on':''}" aria-pressed="${dySec===s}"><span>${esc(dy('s'+s))}</span></button>`).join('')}</div>
    <section class="dy-sheet"><h3 class="dy-print-only">${esc(dy('cover'))} · ${esc(dyMonthName(ym))}</h3>${dySec==='1'?dyReaders(ym):dySec==='2'?dyIssues(ym):dySec==='3'?dyEvents(ym):dyRules()}</section></div>`;
  body.onclick=e=>dyClick(e,body);
  body.oninput=e=>dyInput(e,body);
  body.onsubmit=e=>dySubmit(e,body);
  body.onchange=null;
}
function dyGrid(kind,ym,cols,head,totalLabel){
  const days=dyDays(ym),ys=dyYearStart(ym);
  const before=[];for(let d=new Date(ys+'T00:00:00');d<new Date(ym+'-01T00:00:00');d.setDate(d.getDate()+1)){const z=new Date(d-d.getTimezoneOffset()*6e4);before.push(z.toISOString().slice(0,10));}
  const tB=dySum(kind,before,cols),tM=dySum(kind,days,cols),tY={};cols.forEach(c=>tY[c.k]=tB[c.k]+tM[c.k]);
  const cell=(r,c,d)=>`<td><input type="number" min="0" max="9999" inputmode="numeric" data-dy="${kind}" data-day="${d}" data-k="${c.k}" value="${dyNum(r[c.k])||''}" aria-label="${esc(dyCol(c))} ${lnDate(d)}"></td>`;
  const rows=days.map(d=>{const r=Diary.get(kind,d);const wd=new Date(d+'T00:00:00').getDay();const off=wd===0||wd===6;
    return `<tr class="${off?'is-off':''}"><th scope="row">${+d.slice(8)}${off?`<small>${esc(dy('weekend'))}</small>`:''}</th><td class="dy-total" data-dy-total="${kind}:${d}">${dyTotal(cols,r)||''}</td>${cols.map(c=>cell(r,c,d)).join('')}<td><input type="text" maxlength="200" class="dy-note" data-dy="${kind}" data-day="${d}" data-k="note" value="${esc(r.note||'')}" aria-label="${esc(dy('note'))} ${lnDate(d)}"></td></tr>`;}).join('');
  const sumRow=(label,t,cls)=>`<tr class="dy-sum ${cls}"><th scope="row">${esc(label)}</th><td class="dy-total">${dyTotal(cols,t)}</td>${cols.map(c=>`<td>${t[c.k]}</td>`).join('')}<td></td></tr>`;
  return `<div class="dy-wrap"><table class="dy-table"><thead>${head}</thead><tbody>${sumRow(dy('start'),tB,'is-start')}${rows}</tbody><tfoot>${sumRow(dy('month'),tM,'is-month')}${sumRow(dy('fromYear'),tY,'is-year')}</tfoot></table></div>`;
}
function dyReaders(ym){
  const c=DY_R,th=x=>`<th scope="col">${esc(dyCol(x))}</th>`,th2=x=>`<th rowspan="2" scope="col">${esc(dyCol(x))}</th>`;
  const head=`<tr><th rowspan="2" scope="col">${esc(dy('day'))}</th><th rowspan="2" scope="col" class="dy-total">${esc(dy('total1'))}</th>${th2(c[0])}${th2(c[1])}<th colspan="5" scope="colgroup">${esc(dy('ofThem'))}</th>${th2(c[7])}<th colspan="2" scope="colgroup">${esc(dy('enq'))}</th><th rowspan="2" scope="col">${esc(dy('note'))}</th></tr>
    <tr>${c.slice(2,7).map(th).join('')}${c.slice(8).map(x=>`<th scope="col">${esc(dyCol(x).replace(/^.*?: /,''))}</th>`).join('')}</tr>`;
  return `<h3 class="dy-h">${esc(dy('s1'))}</h3>${dyGrid('readers',ym,c,head)}`;
}
function dyIssues(ym){
  const c=DY_I,th=x=>`<th scope="col">${esc(dyCol(x))}</th>`;
  const head=`<tr><th rowspan="2" scope="col">${esc(dy('day'))}</th><th rowspan="2" scope="col" class="dy-total">${esc(dy('total2'))}</th><th colspan="3" scope="colgroup">${esc(dy('given'))}</th><th colspan="6" scope="colgroup">${esc(dy('content'))}</th><th colspan="3" scope="colgroup">${esc(dy('langs'))}</th><th rowspan="2" scope="col">${esc(dy('note'))}</th></tr>
    <tr>${c.map(th).join('')}</tr>`;
  return `<div class="dy-h-row"><h3 class="dy-h">${esc(dy('s2'))}</h3><button type="button" class="btn btn-primary btn-sm dy-noprint" data-dy-fill>${icon('book')}<span>${esc(dy('fill'))}</span></button></div>${dyGrid('issues',ym,c,head)}`;
}
function dyEvents(ym){
  const list=Diary.events().filter(x=>String(x.day).startsWith(ym)).sort((a,b)=>String(a.day).localeCompare(String(b.day)));
  const today=lnToday();const defDay=today.startsWith(ym)?today:ym+'-01';
  return `<h3 class="dy-h">${esc(dy('s3'))}</h3><p class="dy-hint dy-noprint">${esc(dy('evHint'))}</p>
    <form class="ln-form is-inline dy-noprint" data-dy-form="event"><div class="ln-row">
      <label>${esc(dy('evDate'))}<input type="date" name="day" value="${defDay}" min="${ym}-01" max="${dyDays(ym).at(-1)}" required></label>
      <label class="is-grow">${esc(dy('evTitle'))}<input name="title" maxlength="200" required></label></div>
      <div class="ln-row"><label class="is-grow">${esc(dy('evGroup'))}<input name="group" maxlength="120" list="dyGroups"></label>
      <label>${esc(dy('evCount'))}<input type="number" name="count" min="0" max="9999"></label>
      <label class="is-grow">${esc(dy('evWho'))}<input name="who" maxlength="120"></label>
      <label class="is-grow">${esc(dy('evNote'))}<input name="note" maxlength="200"></label>
      <button class="btn btn-primary" type="submit">${icon('plus')}<span>${esc(dy('evAdd'))}</span></button></div>
      <datalist id="dyGroups"><option value="1–4 сыныптар"><option value="5–8 сыныптар"><option value="9–11 сыныптар"><option value="Ұстаздар"><option value="Ата-аналар"><option value="Барлық оқырмандар"></datalist></form>
    ${list.length?`<div class="dy-wrap"><table class="dy-table dy-events"><thead><tr><th>${esc(dy('evNum'))}</th><th>${esc(dy('evDate'))}</th><th>${esc(dy('evTitle'))}</th><th>${esc(dy('evGroup'))}</th><th>${esc(dy('evCount'))}</th><th>${esc(dy('evWho'))}</th><th>${esc(dy('evNote'))}</th><th class="dy-noprint"></th></tr></thead>
      <tbody>${list.map((x,i)=>{const d=x.data||{};return `<tr><td>${i+1}</td><td>${lnDate(x.day)}</td><td class="dy-left"><b>${esc(d.title||'')}</b></td><td class="dy-left">${esc(d.group||'')}</td><td>${d.count===''||d.count==null?'—':esc(String(d.count))}</td><td class="dy-left">${esc(d.who||'')}</td><td class="dy-left">${esc(d.note||'')}</td><td class="dy-noprint"><button type="button" class="icon-btn ln-del" data-dy-del="${esc(x.id)}" title="${esc(dy('evDel'))}" aria-label="${esc(dy('evDel'))}">${icon('close')}</button></td></tr>`;}).join('')}</tbody></table></div>`:`<p class="ln-empty">${esc(dy('evEmpty'))}</p>`}`;
}
function dyRules(){return `<h3 class="dy-h">${esc(dy('s4'))}</h3><div class="dy-rules">${dy('rules').map(([h,items])=>`<section><h4>${esc(h)}</h4><ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div>`;}
async function dySave(kind,day){
  const id=kind+':'+day;let row=Diary.rows.find(x=>x.id===id);
  const data=row?row.data:{};
  const res=await Account.sb.from('lib_diary').upsert({id,kind,day,data});
  if(res.error){toast(dy('fail'));return false;}
  if(!row)Diary.rows.push({id,kind,day,data});
  return true;
}
function dyInput(e,body){
  const i=e.target.closest('[data-dy]');if(!i)return;
  const kind=i.dataset.dy,day=i.dataset.day,k=i.dataset.k,id=kind+':'+day;
  let row=Diary.rows.find(x=>x.id===id);if(!row){row={id,kind,day,data:{},_new:true};Diary.rows.push(row);}
  if(k==='note')row.data.note=i.value.slice(0,200);else row.data[k]=dyNum(i.value);
  const cols=kind==='readers'?DY_R:DY_I;const tc=$(`[data-dy-total="${id}"]`,body);if(tc)tc.textContent=dyTotal(cols,row.data)||'';
  clearTimeout(dySaveT[id]);dySaveT[id]=setTimeout(async()=>{const r=await Account.sb.from('lib_diary').upsert({id,kind,day,data:row.data});if(r.error){toast(dy('fail'));return;}delete row._new;dyRefreshSums(body);},600);
}
function dyRefreshSums(body){ // redraw the total rows without losing the cursor in the day cells
  const sheet=$('.dy-sheet',body);if(!sheet||!['1','2'].includes(dySec))return;
  const fresh=document.createElement('div');fresh.innerHTML=dySec==='1'?dyReaders(dyMonth):dyIssues(dyMonth);
  ['.is-start','.is-month','.is-year'].forEach(s=>{const a=$(`.dy-sum${s}`,sheet),b=$(`.dy-sum${s}`,fresh);if(a&&b)a.innerHTML=b.innerHTML;});
}
async function dyClick(e,body){
  const g=s=>e.target.closest(s);let x;
  if((x=g('[data-dy-sec]'))){dySec=x.dataset.dySec;return dyDraw(body);}
  if((x=g('[data-dy-month]'))){const [y,m]=dyMonth.split('-').map(Number);const d=new Date(y,m-1+(+x.dataset.dyMonth),1);dyMonth=`${d.getFullYear()}-${dyPad(d.getMonth()+1)}`;return dyDraw(body);}
  if(g('[data-dy-print]')){document.body.classList.add('print-diary');const off=()=>{document.body.classList.remove('print-diary');removeEventListener('afterprint',off);};addEventListener('afterprint',off);print();setTimeout(off,1500);return;}
  if(g('[data-dy-fill]')){
    let stock=[],loans=[];try{await Loans.load();stock=Loans.stock;loans=Loans.loans;}catch(err){toast(ln('failLoad'));return;}
    const by={};loans.forEach(l=>{const day=String(l.issued_at).slice(0,10);if(!day.startsWith(dyMonth))return;const k=stock.find(s=>s.id===l.stock_id);if(!k||k.kind==='textbook')return;
      const b=k.book_id&&byId[k.book_id];const r=by[day]||(by[day]={books:0,fic:0,lkk:0,lru:0,lfl:0});r.books++;
      if(b&&(b.section==='I'||b.section==='II'))r.fic++;const lg=(b&&b.langs&&b.langs[0])||'';if(lg==='kk')r.lkk++;else if(lg==='ru')r.lru++;else if(lg)r.lfl++;});
    const days=Object.keys(by);if(!days.length){toast(dy('fillNone'));return;}
    if(!confirm(dy('fillAsk')))return;
    for(const d of days){const id='issues:'+d;let row=Diary.rows.find(x=>x.id===id);if(!row){row={id,kind:'issues',day:d,data:{}};Diary.rows.push(row);}Object.assign(row.data,by[d]);
      const r=await Account.sb.from('lib_diary').upsert({id,kind:'issues',day:d,data:row.data});if(r.error){toast(dy('fail'));return;}}
    toast(dy('filled',days.length));return dyDraw(body);}
  if((x=g('[data-dy-del]'))){const row=Diary.rows.find(r=>r.id===x.dataset.dyDel);if(!row||!confirm(dy('evConfirm').replace('%s',row.data?.title||'')))return;
    const r=await Account.sb.from('lib_diary').delete().eq('id',row.id);if(r.error){toast(dy('fail'));return;}Diary.rows=Diary.rows.filter(y=>y!==row);return dyDraw(body);}
}
async function dySubmit(e,body){
  const f=e.target.closest('[data-dy-form="event"]');if(!f)return;e.preventDefault();
  const fd=new FormData(f);const title=String(fd.get('title')||'').trim().slice(0,200);if(!title){toast(dy('needTitle'));return;}
  const day=String(fd.get('day')||'').slice(0,10)||lnToday();const cnt=String(fd.get('count')||'').trim();
  const row={id:'event:'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind:'event',day,
    data:{title,group:String(fd.get('group')||'').trim().slice(0,120),count:cnt===''?'':dyNum(cnt),who:String(fd.get('who')||'').trim().slice(0,120),note:String(fd.get('note')||'').trim().slice(0,200)}};
  const btn=f.querySelector('[type=submit]');btn.disabled=true;
  const r=await Account.sb.from('lib_diary').upsert(row);btn.disabled=false;if(r.error){toast(dy('fail'));return;}
  Diary.rows.push(row);toast(dy('saved'));dyDraw(body);
}

/* ---------- «Выложить»: one simple screen for everything the librarian publishes.
   1) where (news or a section of «О библиотеке») → 2) what (photo, video, file, link or just text) → 3) a title, then «Опубликовать».
   Section posts live in lib_settings, key 'posts' ({items:[...]}): readable by everyone, writable only by the librarian.
   News go to lib_news; their extra photos, videos, files and links are kept in text._m. ---------- */
const PW={
ru:{lead:'Здесь можно выложить на сайт что угодно. Просто идите по шагам:',how:'Как это работает',
  h1:'Выберите, куда',h2:'Выберите, что',h3:'Напишите заголовок',h4:'Нажмите «Опубликовать»',
  s1:'Куда выложить?',s2:'Что хотите выложить?',s2sub:'Выберите одно или несколько. Например, и фото, и файл.',s3:'Подпишите',
  news:'Новости',newsSub:'на главной странице',secSub:'раздел',
  photo:'Фото',photoSub:'одно или сразу несколько',video:'Видео',videoSub:'с телефона или компьютера, до 50 МБ',file:'Файл',fileSub:'PDF, Word, презентация, Excel',link:'Ссылка',linkSub:'YouTube, Instagram, TikTok, любой сайт',text:'Только текст',textSub:'объявление без фото',
  drop:'Файлы можно просто перетащить сюда мышкой.',linkPh:'Вставьте ссылку сюда',linkAdd:'Добавить',linkBad:'Это не похоже на ссылку. Скопируйте адрес целиком, он начинается с https://',
  linkHere:'откроется прямо на сайте',linkBtn:'будет кнопкой «Открыть»',added:'Добавлено:',remove:'Убрать',
  title:'Заголовок',must:'обязательно',opt:'не обязательно',titlePh:'Например: Мақал-мәтелдер сайысы',body:'Текст',bodyPh:'Можно оставить пустым. Или напишите пару слов: что, где, когда.',
  more:'Дата и другие настройки (можно не трогать)',date:'Дата',type:'Рубрика новости',hide:'Пока не показывать на сайте (черновик)',
  publish:'Опубликовать',save:'Сохранить изменения',cancel:'Отменить изменения',
  needDest:'Сначала выберите, куда выложить (шаг 1).',needTitle:'Остался заголовок: напишите его в шаге 3.',ready:'Всё готово, можно публиковать.',
  up:(i,n)=>`Загружаем ${i} из ${n}…`,saving:'Сохраняем…',stay:'Не закрывайте страницу, пока идёт загрузка.',
  doneT:'Готово! Уже на сайте',doneDraft:'Сохранено как черновик',see:'Посмотреть на сайте',again:'Выложить ещё',
  editing:t=>`Вы меняете запись «${t}»`,already:d=>`Уже выложено: ${d}`,pickDest:'Выберите раздел в шаге 1, и здесь появится то, что в нём уже выложено.',
  bigVideo:'Видео больше 50 МБ, сайт его не примет. Выложите его на YouTube и вставьте сюда ссылку.',bigFile:'Файл больше 50 МБ. Уменьшите его или вставьте ссылку на Google Диск.',badPhoto:'Это фото не открывается. Сохраните его как JPG и попробуйте ещё раз.',maxPhoto:'Можно не больше 8 фото в одной записи.',
  net:'Не получилось: похоже, пропал интернет. Ничего не потеряно, нажмите кнопку ещё раз.',fail:'Не получилось сохранить. Ничего не потеряно, нажмите кнопку ещё раз.',draft:'Черновик',langs:'Эта новость на нескольких языках, открываем полную форму.'},
kk:{lead:'Мұнда сайтқа кез келген нәрсені жариялауға болады. Қадамдармен жүріңіз:',how:'Бұл қалай жұмыс істейді',
  h1:'Қайда екенін таңдаңыз',h2:'Не екенін таңдаңыз',h3:'Тақырыбын жазыңыз',h4:'«Жариялау» батырмасын басыңыз',
  s1:'Қайда жариялаймыз?',s2:'Не жариялағыңыз келеді?',s2sub:'Біреуін немесе бірнешеуін таңдаңыз. Мысалы, сурет те, файл да.',s3:'Тақырып жазыңыз',
  news:'Жаңалықтар',newsSub:'басты бетте',secSub:'бөлім',
  photo:'Сурет',photoSub:'біреу немесе бірден бірнешеу',video:'Бейне',videoSub:'телефоннан не компьютерден, 50 МБ-қа дейін',file:'Файл',fileSub:'PDF, Word, презентация, Excel',link:'Сілтеме',linkSub:'YouTube, Instagram, TikTok, кез келген сайт',text:'Тек мәтін',textSub:'суретсіз хабарландыру',
  drop:'Файлдарды тінтуірмен осында сүйреп әкелуге де болады.',linkPh:'Сілтемені осында қойыңыз',linkAdd:'Қосу',linkBad:'Бұл сілтемеге ұқсамайды. Мекенжайды толық көшіріңіз, ол https:// деп басталады',
  linkHere:'сайттың өзінде ашылады',linkBtn:'«Ашу» батырмасы болады',added:'Қосылды:',remove:'Алып тастау',
  title:'Тақырып',must:'міндетті',opt:'міндетті емес',titlePh:'Мысалы: Мақал-мәтелдер сайысы',body:'Мәтін',bodyPh:'Бос қалдыруға болады. Немесе бірнеше сөз жазыңыз: не, қайда, қашан.',
  more:'Күні және басқа баптаулар (тимесеңіз де болады)',date:'Күні',type:'Жаңалық айдары',hide:'Әзірге сайтта көрсетпеу (жоба)',
  publish:'Жариялау',save:'Өзгерістерді сақтау',cancel:'Өзгерістерден бас тарту',
  needDest:'Алдымен қайда жариялайтыныңызды таңдаңыз (1-қадам).',needTitle:'Тақырып қалды: оны 3-қадамда жазыңыз.',ready:'Бәрі дайын, жариялауға болады.',
  up:(i,n)=>`Жүктелуде: ${i} / ${n}…`,saving:'Сақталуда…',stay:'Жүктеліп біткенше бетті жаппаңыз.',
  doneT:'Дайын! Сайтта шықты',doneDraft:'Жоба ретінде сақталды',see:'Сайттан көру',again:'Тағы жариялау',
  editing:t=>`Сіз «${t}» жазбасын өзгертіп жатырсыз`,already:d=>`Жарияланғандар: ${d}`,pickDest:'1-қадамда бөлімді таңдаңыз, сонда жарияланғандары осында шығады.',
  bigVideo:'Бейне 50 МБ-тан үлкен, сайт қабылдамайды. Оны YouTube-ке салып, сілтемесін осында қойыңыз.',bigFile:'Файл 50 МБ-тан үлкен. Кішірейтіңіз немесе Google Диск сілтемесін қойыңыз.',badPhoto:'Бұл сурет ашылмайды. Оны JPG етіп сақтап, қайталап көріңіз.',maxPhoto:'Бір жазбада 8 суреттен артық болмайды.',
  net:'Болмады: интернет үзілген сияқты. Ештеңе жоғалған жоқ, батырманы қайта басыңыз.',fail:'Сақталмады. Ештеңе жоғалған жоқ, батырманы қайта басыңыз.',draft:'Жоба',langs:'Бұл жаңалық бірнеше тілде, толық пішінді ашамыз.'},
en:{lead:'Publish anything on the site. Just follow the steps:',how:'How it works',
  h1:'Choose where',h2:'Choose what',h3:'Write a title',h4:'Press «Publish»',
  s1:'Where should it go?',s2:'What do you want to publish?',s2sub:'Pick one or several, for example a photo and a file.',s3:'Add a title',
  news:'News',newsSub:'on the home page',secSub:'section',
  photo:'Photo',photoSub:'one or several at once',video:'Video',videoSub:'from a phone or computer, up to 50 MB',file:'File',fileSub:'PDF, Word, slides, Excel',link:'Link',linkSub:'YouTube, Instagram, TikTok, any site',text:'Text only',textSub:'a notice without a photo',
  drop:'You can also drag files here.',linkPh:'Paste the link here',linkAdd:'Add',linkBad:'This does not look like a link. Copy the whole address, it starts with https://',
  linkHere:'opens right on the site',linkBtn:'shown as an «Open» button',added:'Added:',remove:'Remove',
  title:'Title',must:'required',opt:'optional',titlePh:'For example: Proverbs contest',body:'Text',bodyPh:'You can leave this empty. Or write a few words: what, where, when.',
  more:'Date and other settings (you can skip this)',date:'Date',type:'News category',hide:'Do not show on the site yet (draft)',
  publish:'Publish',save:'Save changes',cancel:'Discard changes',
  needDest:'First choose where to publish (step 1).',needTitle:'Only the title is left: write it in step 3.',ready:'Everything is ready to publish.',
  up:(i,n)=>`Uploading ${i} of ${n}…`,saving:'Saving…',stay:'Keep this page open until the upload finishes.',
  doneT:'Done! It is on the site',doneDraft:'Saved as a draft',see:'See it on the site',again:'Publish something else',
  editing:t=>`You are editing «${t}»`,already:d=>`Already published: ${d}`,pickDest:'Choose a section in step 1 to see what is already there.',
  bigVideo:'The video is over 50 MB, the site cannot take it. Put it on YouTube and paste the link here.',bigFile:'The file is over 50 MB. Make it smaller or paste a Google Drive link.',badPhoto:'This photo cannot be opened. Save it as JPG and try again.',maxPhoto:'No more than 8 photos in one post.',
  net:'It did not work: the internet seems to be off. Nothing is lost, press the button again.',fail:'Could not save. Nothing is lost, press the button again.',draft:'Draft',langs:'This news item has several languages, opening the full form.'}};
const pw=(k,...x)=>{const v=(PW[lang]||PW.ru)[k]??PW.ru[k];return typeof v==='function'?v(...x):v;};
/* change the saved posts on top of the newest server copy, so two devices do not erase each other's posts */
async function changePosts(fn){
  const r=await Account.sb.from('lib_settings').select('*').eq('key','posts').maybeSingle();if(r.error)throw r.error;
  const next=fn((r.data?.value?.items||[]).slice());
  const res=await Account.sb.from('lib_settings').upsert({key:'posts',value:{items:next},updated_at:new Date().toISOString()});if(res.error)throw res.error;
  Lib.posts=next.slice();renderAboutTree();return next;
}
/* photos of any size: made smaller in the browser, which also removes the shooting place saved inside the photo */
async function shrinkPhoto(file){
  if(/gif$/i.test(file.type)&&file.size<5e6)return file;
  const url=URL.createObjectURL(file);
  try{
    const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url;});
    const k=Math.min(1,2000/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
    const b=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.86));if(!b)throw new Error('photo');
    return new File([b],'photo.jpg',{type:'image/jpeg'});
  }finally{URL.revokeObjectURL(url);}
}
const pwNew=dest=>({dest:dest||'',id:'',title:'',text:'',date:lnToday(),hidden:false,type:'library',items:[],linkOpen:false,busy:false,done:null,keep:null});
let pwS=null,pwRoute='';
addEventListener('beforeunload',e=>{if(pwS?.busy){e.preventDefault();e.returnValue='';}});
const pwDests=()=>[{id:'news',name:pw('news'),sub:pw('newsSub'),icon:'star'},...AB.map(b=>({id:b.id,name:b.name,sub:lang!=='kk'&&b.sub?.[lang]||pw('secSub'),icon:b.icon}))];
const pwItemsOf=p=>[...postImages(p).map(url=>({k:'image',url})),...postVideos(p).map(url=>({k:'video',url})),...postDocs(p).map(d=>({k:'doc',url:d.url,name:d.name||''})),...postLinks(p).map(url=>({k:'link',url}))];
const newsAsPost=n=>{const m=n.text?._m||{};const pic=n.image_url&&fileKind(n.image_url)==='image';return {images:[...(pic?[n.image_url]:[]),...(m.images||[])],videos:m.videos||[],docs:[...(n.image_url&&!pic?[{url:n.image_url,name:''}]:[]),...(m.docs||[])],links:[...(/^https?:/i.test(n.link||'')?[n.link]:[]),...(m.links||[])]};};
const newsLangs=n=>['ru','kk','en'].filter(l=>String(n.title?.[l]||n.text?.[l]||'').trim());
async function admPosts(body,params){
  const key=location.hash;
  if(!pwS||pwRoute!==key||pwS.done){if(!(pwS?.busy)){const b=params?.get('branch')||'';pwS=pwNew(pwDests().some(d=>d.id===b)?b:'');pwRoute=key;pwS.wantId=params?.get('edit')||'';}}
  const focusSec=params?.get('focus')==='section';
  body.innerHTML=`<p class="adm-count">…</p>`;
  const [pr,nr]=await Promise.all([Account.sb.from('lib_settings').select('*').eq('key','posts').maybeSingle(),Account.sb.from('lib_news').select('*').order('date',{ascending:false})]);
  if(pr.error||nr.error){console.warn('posts',pr.error||nr.error);body.innerHTML=`<p class="ln-note">${esc(pw('net'))}</p>`;return;}
  let posts=(pr.data?.value?.items||[]).slice(),news=nr.data||[];
  const S=pwS,destName=()=>pwDests().find(d=>d.id===S.dest)?.name||'';

  const startEdit=(dest,id)=>{
    const p=dest==='news'?news.find(n=>n.id===id):posts.find(x=>x.id===id);if(!p)return false;
    if(dest==='news'&&newsLangs(p).length>1){toast(pw('langs'));location.hash='#/admin/newsitem?id='+id;return false;}
    const l=dest==='news'?(newsLangs(p)[0]||'kk'):null;
    Object.assign(S,pwNew(dest),{id,keep:p,date:p.date,hidden:p.published===false,title:l?p.title?.[l]||'':p.title||'',text:l?p.text?.[l]||'':p.text||'',type:p.type||'library',items:pwItemsOf(l?newsAsPost(p):p)});return true;};
  if(S.wantId){const id=S.wantId;S.wantId='';startEdit(S.dest,id);}

  const stepOk=()=>({1:!!S.dest,2:S.items.length>0||!!S.title.trim(),3:!!S.title.trim()});
  const itemHTML=(it,i)=>{const info=it.k==='link'?linkInfo(it.url):null;const src=it.url||it.preview;
    return `<li class="pw-item is-${it.k}">${it.k==='image'?`<img src="${esc(src)}" alt="">`:it.k==='video'?`<video src="${esc(src)}" muted playsinline preload="metadata"></video>`:`<span class="pw-item-ico">${icon(it.k==='link'?(info?.embed?'play':'external'):'book')}</span>`}
      <span class="pw-item-t">${it.k==='link'?`<b>${esc(info?.name||it.url)}</b><small class="${info?.embed?'is-here':''}">${esc(pw(info?.embed?'linkHere':'linkBtn'))}</small>`:`<b>${esc(it.name||(it.k==='image'?pw('photo'):it.k==='video'?pw('video'):docLabel(it.url)))}</b>`}</span>
      <button type="button" class="pw-x" data-pw-rm="${i}" aria-label="${esc(pw('remove'))}" title="${esc(pw('remove'))}">${icon('close')}</button></li>`;};
  const tile=(k,ic,cls='')=>`<button type="button" class="pw-tile is-${k} ${cls}" data-pw-add="${k}"><span class="pw-tile-ico">${icon(ic)}</span><b>${esc(pw(k))}</b><small>${esc(pw(k+'Sub'))}</small></button>`;

  const paint=()=>{ // everything except the text fields, so typing is never interrupted
    const ok=stepOk();
    [1,2,3].forEach(n=>{const c=$(`.pw-step[data-step-n="${n}"]`,body);if(c)c.classList.toggle('is-ok',ok[n]);const h=$(`.pw-how [data-how="${n}"]`,body);if(h)h.classList.toggle('is-ok',ok[n]);});
    $$('[data-pw-dest]',body).forEach(b=>{const on=b.dataset.pwDest===S.dest;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));});
    const box=$('.pw-items',body);if(box)box.innerHTML=S.items.length?`<b>${esc(pw('added'))}</b><ul>${S.items.map(itemHTML).join('')}</ul>`:'';
    const lr=$('.pw-linkrow',body);if(lr)lr.hidden=!S.linkOpen;
    const st=$('.pw-status',body);if(st&&!S.busy){st.textContent=!S.dest?pw('needDest'):!S.title.trim()?pw('needTitle'):pw('ready');st.classList.toggle('is-ready',!!S.dest&&!!S.title.trim());st.classList.remove('is-bad');}
    const ty=$('.pw-type',body);if(ty)ty.hidden=S.dest!=='news';
    const go=$('[data-pw-go]',body);if(go)go.disabled=S.busy;
    drawList();
  };
  const drawList=()=>{
    const box=$('.pw-list',body);if(!box)return;if(!S.dest){box.innerHTML=`<p class="ln-empty">${esc(pw('pickDest'))}</p>`;return;}
    const isN=S.dest==='news';const list=(isN?news:posts.filter(p=>p.branch===S.dest)).slice().sort((x,y)=>(String(y.date).localeCompare(String(x.date))||String(y.updated_at||'').localeCompare(String(x.updated_at||''))));
    const row=p=>{const q=isN?newsAsPost(p):p;const ttl=isN?L(p.title):p.title,txt=isN?L(p.text):p.text||'';const im=postImages(q)[0];const marks=[postImages(q).length&&'image',postVideos(q).length&&'play',postDocs(q).length&&'book',postLinks(q).length&&'link'].filter(Boolean);
      return `<li class="adm-row${p.published===false?' is-hidden':''}${p.id===S.id?' is-editing':''}"><span class="pw-thumb">${im?`<img src="${esc(im)}" alt="" loading="lazy">`:icon(marks[0]||'book')}</span><span class="adm-main"><b>${esc(ttl)}</b><small>${esc(lnDate(p.date))} <span class="pw-marks">${marks.map(m=>icon(m)).join('')}</span>${txt?' · '+esc(txt.slice(0,70))+(txt.length>70?'…':''):''}</small>${p.published===false?`<span class="adm-badges"><i class="is-hid">${esc(pw('draft'))}</i></span>`:''}</span><span class="adm-actions"><button type="button" class="btn btn-quiet btn-sm" data-pw-edit="${esc(p.id)}">${esc(a('edit'))}</button><button type="button" class="btn btn-quiet btn-sm is-danger" data-pw-del="${esc(p.id)}">${esc(a('del'))}</button></span></li>`;};
    const br=AB.find(b=>b.id===S.dest);const all=br?AM.filter(m=>(m.branches||[]).includes(br.id)):[];const hide=new Set(br?branchCfg(br.id).hide||[]:[]);
    box.innerHTML=`<h2 class="pw-list-h">${esc(pw('already',destName()))}</h2>${list.length?`<ul class="adm-list">${list.map(row).join('')}</ul>`:`<p class="ln-empty">${esc(a('postsEmpty'))}</p>`}
      ${br?`<details class="pp-sec"${focusSec?' open':''}><summary>${icon('sliders')}<span>${esc(a('secTitle'))} · ${esc(br.name)}</span></summary><form class="ln-form" data-pw-sec>
        <label>${esc(a('secDesc'))}<textarea name="desc" rows="3" maxlength="600">${esc(branchText(br))}</textarea></label>
        ${all.length?`<fieldset class="pp-media"><legend>${esc(a('secMedia'))}</legend>${all.map(m=>`<label class="ln-check"><input type="checkbox" name="show" value="${esc(mediaKey(m))}" ${hide.has(mediaKey(m))?'':'checked'}> ${esc(L(m.title))}</label>`).join('')}</fieldset>`:''}
        <div class="ln-actions"><button class="btn btn-primary btn-sm" type="submit">${icon('check')}<span>${esc(a('secSave'))}</span></button></div></form></details>`:''}`;
  };
  const draw=()=>{
    if(S.done){body.innerHTML=`<div class="pw pw-done"><span class="pw-done-ico">${icon('check')}</span><h2>${esc(pw(S.done.draft?'doneDraft':'doneT'))}</h2><p>«${esc(S.done.title)}» · ${esc(S.done.where)}</p><div class="pw-done-act"><button type="button" class="btn btn-primary" data-pw-again>${icon('plus')}<span>${esc(pw('again'))}</span></button>${S.done.draft?'':`<button type="button" class="btn btn-quiet" data-pw-see>${icon('arrow')}<span>${esc(pw('see'))}</span></button>`}</div></div><div class="pw-list"></div>`;drawList();return;}
    body.innerHTML=`<div class="pw${S.id?' is-edit':''}">
      <div class="pw-how" aria-label="${esc(pw('how'))}"><p>${esc(pw('lead'))}</p><ol>${[1,2,3,4].map(n=>`<li data-how="${n}"><i>${n}</i><span>${esc(pw('h'+n))}</span></li>`).join('')}</ol></div>
      ${S.id?`<div class="pw-editing"><span>${icon('sliders')}${esc(pw('editing',S.title))}</span><button type="button" class="btn btn-quiet btn-sm" data-pw-cancel>${esc(pw('cancel'))}</button></div>`:''}
      <section class="pw-step" data-step-n="1"${S.id?' hidden':''}><h2><i>1</i>${esc(pw('s1'))}</h2><div class="pw-dests">${pwDests().map(d=>`<button type="button" class="pw-dest is-${d.id}" data-pw-dest="${d.id}"><span class="pw-dest-ico">${icon(d.icon)}</span><span><b>${esc(d.name)}</b><small>${esc(d.sub)}</small></span></button>`).join('')}<a class="pw-dest is-book" href="#/admin/book"><span class="pw-dest-ico">${icon('plus')}</span><span><b>${esc(nb('tile'))}</b><small>${esc(nb('tileSub'))}</small></span></a></div></section>
      <section class="pw-step" data-step-n="2" data-pw-drop><h2><i>2</i>${esc(pw('s2'))}</h2><p class="pw-sub">${esc(pw('s2sub'))}</p>
        <div class="pw-tiles">${tile('photo','image')}${tile('video','play')}${tile('file','book')}${tile('link','link')}${tile('text','menu')}</div>
        <input type="file" hidden data-pw-file="photo" accept="image/*" multiple><input type="file" hidden data-pw-file="video" accept="video/*"><input type="file" hidden data-pw-file="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,application/pdf" multiple>
        <div class="pw-linkrow" hidden><input type="text" inputmode="url" class="pw-in" data-pw-link placeholder="${esc(pw('linkPh'))}" aria-label="${esc(pw('linkPh'))}" autocomplete="off"><button type="button" class="btn btn-primary" data-pw-linkadd>${icon('plus')}<span>${esc(pw('linkAdd'))}</span></button></div>
        <div class="pw-items" aria-live="polite"></div><p class="pw-drop-note">${esc(pw('drop'))}</p></section>
      <section class="pw-step" data-step-n="3"><h2><i>3</i>${esc(pw('s3'))}</h2>
        <label class="pw-field"><span>${esc(pw('title'))} <em class="is-must">${esc(pw('must'))}</em></span><input class="pw-in" data-pw-f="title" maxlength="200" placeholder="${esc(pw('titlePh'))}" value="${esc(S.title)}" autocomplete="off"></label>
        <label class="pw-field"><span>${esc(pw('body'))} <em>${esc(pw('opt'))}</em></span><textarea class="pw-in" data-pw-f="text" rows="4" maxlength="4000" placeholder="${esc(pw('bodyPh'))}">${esc(S.text)}</textarea></label>
        <details class="pw-more"><summary>${esc(pw('more'))}</summary><div class="pw-more-in"><label class="pw-field"><span>${esc(pw('date'))}</span><input class="pw-in" type="date" data-pw-f="date" value="${esc(S.date)}"></label><label class="pw-field pw-type"><span>${esc(pw('type'))}</span><select class="pw-in" data-pw-f="type">${NEWS_TYPES.map(x=>`<option value="${x}"${x===S.type?' selected':''}>${esc(t('news_'+x))}</option>`).join('')}</select></label><label class="ln-check"><input type="checkbox" data-pw-f="hidden" ${S.hidden?'checked':''}> ${esc(pw('hide'))}</label></div></details></section>
      <div class="pw-go"><button type="button" class="btn btn-primary pw-go-btn" data-pw-go>${icon('check')}<span>${esc(pw(S.id?'save':'publish'))}</span></button><p class="pw-status" role="status" aria-live="polite"></p></div></div>
      <div class="pw-list"></div>`;
    paint();
    if(focusSec)$('.pp-sec',body)?.scrollIntoView({block:'center'});
  };
  const bad=(m,step)=>{const st=$('.pw-status',body);if(st){st.textContent=m;st.classList.add('is-bad');st.classList.remove('is-ready');}toast(m);
    const c=step&&$(`.pw-step[data-step-n="${step}"]`,body);if(c){c.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});c.classList.remove('is-nudge');void c.offsetWidth;c.classList.add('is-nudge');}};
  const addFiles=files=>{let msg='';
    for(const f of files){const k=fileKind(f.name,f.type);
      if(k==='image'&&S.items.filter(i=>i.k==='image').length>=8){msg=pw('maxPhoto');continue;}
      if(k==='video'&&f.size>50*1048576){msg=pw('bigVideo');S.linkOpen=true;continue;}
      if(k==='doc'&&f.size>50*1048576){msg=pw('bigFile');S.linkOpen=true;continue;}
      const clean=f.name.replace(/\.[a-z0-9]+$/i,'').replace(/_/g,' ').replace(/\s*\(\d+\)\s*$/,'').trim().slice(0,120);
      S.items.push({k,file:f,name:k==='doc'?clean:'',preview:k==='doc'?'':URL.createObjectURL(f)});
      if(k==='doc'&&!S.title.trim()&&clean){S.title=clean;const ti=$('[data-pw-f="title"]',body);if(ti)ti.value=clean;}}
    paint();if(msg)toast(msg);};
  const addLink=quiet=>{const inp=$('[data-pw-link]',body);const raw=inp?.value.trim();if(!raw)return true;const info=linkInfo(raw);
    if(!info){if(!quiet)toast(pw('linkBad'));inp.classList.add('is-bad');inp.focus();return false;}
    inp.classList.remove('is-bad');inp.value='';if(!S.items.some(i=>i.k==='link'&&i.url===info.url))S.items.push({k:'link',url:info.url});paint();return true;};
  const publish=async()=>{
    if(S.busy)return;
    if(!S.dest)return bad(pw('needDest'),1);
    if(!addLink())return bad(pw('linkBad'),2);
    if(!S.title.trim()){bad(pw('needTitle'),3);$('[data-pw-f="title"]',body)?.focus({preventScroll:true});return;}
    S.busy=true;paint();const st=$('.pw-status',body),say=m=>{if(st){st.textContent=m;st.classList.remove('is-bad');}};
    try{
      const todo=S.items.filter(i=>i.file);let n=0;
      for(const it of todo){n++;say(`${pw('up',n,todo.length)} ${pw('stay')}`);
        if(it.k==='image'){let ph;try{ph=await shrinkPhoto(it.file);}catch{throw new Error('PHOTO');}it.url=await libUpload(ph,'posts',5);}
        else it.url=await libUpload(it.file,it.k==='video'?'posts-video':'posts-docs',50);
        delete it.file;} // already uploaded files are not sent again if a later step fails
      say(pw('saving'));
      const of=k=>S.items.filter(i=>i.k===k);const images=of('image').map(i=>i.url),videos=of('video').map(i=>i.url),docs=of('doc').map(i=>({url:i.url,name:i.name||''})),links=of('link').map(i=>i.url);
      const title=S.title.trim().slice(0,200),text=S.text.trim().slice(0,4000),date=S.date||lnToday(),now=new Date().toISOString();
      if(S.dest==='news'){
        const old=S.id?S.keep:null;const l=old?(newsLangs(old)[0]||'kk'):/[әғқңөұүһі]/i.test(title+text)?'kk':/[а-яё]/i.test(title+text)?'ru':lang;
        const m={images:images.slice(1),videos,docs,links};const row={type:S.type,date,title:{[l]:title},text:{...(text?{[l]:text}:{}),_m:m},image_url:images[0]||null,link:/^#/.test(old?.link||'')?old.link:null,published:!S.hidden,updated_at:now};
        const res=S.id?await Account.sb.from('lib_news').update(row).eq('id',S.id):await Account.sb.from('lib_news').insert(row);if(res.error)throw res.error;
        const fresh=await Account.sb.from('lib_news').select('*').order('date',{ascending:false});if(!fresh.error){news=fresh.data||[];Lib.news=news;Lib.apply();renderNews();$$('#newsList [data-reveal]').forEach(el=>el.classList.add('is-in'));}
      }else{
        const row={branch:S.dest,title,date,text,image_url:images[0]||null,images,videos,video_url:videos[0]||null,video_link:null,link:null,links,docs,doc_url:docs[0]?.url||null,doc_name:docs[0]?.name||null,published:!S.hidden,updated_at:now};
        if(S.keep?.video_poster&&S.keep.video_url===row.video_url)row.video_poster=S.keep.video_poster;else row.video_poster=null;
        const id=S.id||(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
        posts=await changePosts(items=>items.some(p=>p.id===id)?items.map(p=>p.id===id?{...p,...row}:p):[...items,{id,...row}]);
      }
      const done={title,where:destName(),draft:S.hidden};S.items.forEach(i=>i.preview&&URL.revokeObjectURL(i.preview));
      Object.assign(S,pwNew(S.dest),{done});draw();$('.pw-done',body)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});
    }catch(err){console.warn('publish',err);S.busy=false;paint();const m=String(err?.message||err);bad(m==='PHOTO'?pw('badPhoto'):/МБ|MB/.test(m)?m:/fetch|network|load failed/i.test(m)?pw('net'):pw('fail'),m==='PHOTO'?2:0);}
  };
  draw();
  body.onclick=async e=>{
    let x;const g=s=>(x=e.target.closest(s));if(S.busy)return;
    if(g('[data-pw-dest]')){S.dest=x.dataset.pwDest;return paint();}
    if(g('[data-pw-add]')){const k=x.dataset.pwAdd;
      if(k==='link'){S.linkOpen=true;paint();$('[data-pw-link]',body)?.focus();return;}
      if(k==='text'){const ti=$('[data-pw-f="title"]',body);$('.pw-step[data-step-n="3"]',body).scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});ti?.focus({preventScroll:true});return;}
      $(`[data-pw-file="${k}"]`,body).click();return;}
    if(g('[data-pw-linkadd]'))return void addLink();
    if(g('[data-pw-rm]')){const it=S.items.splice(+x.dataset.pwRm,1)[0];if(it?.preview)URL.revokeObjectURL(it.preview);return paint();}
    if(g('[data-pw-go]'))return publish();
    if(g('[data-pw-again]')){S.done=null;draw();body.scrollIntoView({block:'start'});return;}
    if(g('[data-pw-see]')){if(S.dest==='news')location.hash='#/news';else{aboutBranch=S.dest;renderAboutTree();location.hash='#/about';setTimeout(()=>$('#branchPanes')?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'}),700);}return;}
    if(g('[data-pw-cancel]')){Object.assign(S,pwNew(S.dest));return draw();}
    if(g('[data-pw-edit]')){if(startEdit(S.dest,x.dataset.pwEdit)){draw();$('.pw',body).scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});}return;}
    if(g('[data-pw-del]')){const id=x.dataset.pwDel,isN=S.dest==='news';const p=(isN?news:posts).find(r=>r.id===id);if(!p||!confirm(a('postDelAsk').replace('%s',isN?L(p.title):p.title)))return;
      try{if(isN){const res=await Account.sb.from('lib_news').delete().eq('id',id);if(res.error)throw res.error;news=news.filter(n=>n.id!==id);Lib.news=news;Lib.apply();renderNews();}
        else posts=await changePosts(items=>items.filter(r=>r.id!==id));}catch(err){console.warn('post',err);toast(pw('fail'));return;}
      if(S.id===id){Object.assign(S,pwNew(S.dest));draw();}else drawList();toast(a('deleted'));}
  };
  body.oninput=e=>{const f=e.target.dataset?.pwF;if(!f)return;S[f]=e.target.type==='checkbox'?e.target.checked:e.target.value;if(f==='title')paintLight();};
  const paintLight=()=>{const ok=stepOk();[2,3].forEach(n=>{$(`.pw-step[data-step-n="${n}"]`,body)?.classList.toggle('is-ok',ok[n]);$(`.pw-how [data-how="${n}"]`,body)?.classList.toggle('is-ok',ok[n]);});const st=$('.pw-status',body);if(st){st.textContent=!S.dest?pw('needDest'):!S.title.trim()?pw('needTitle'):pw('ready');st.classList.toggle('is-ready',!!S.dest&&!!S.title.trim());st.classList.remove('is-bad');}};
  body.onchange=e=>{const i=e.target.closest('[data-pw-file]');if(i){const fs=[...i.files];i.value='';addFiles(fs);}};
  body.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('[data-pw-link]')){e.preventDefault();addLink();}};
  body.ondragover=e=>{const z=e.target.closest('[data-pw-drop]');if(z&&[...(e.dataTransfer?.types||[])].includes('Files')){e.preventDefault();z.classList.add('is-drag');}};
  body.ondragleave=e=>{const z=e.target.closest('[data-pw-drop]');if(z&&!z.contains(e.relatedTarget))z.classList.remove('is-drag');};
  body.ondrop=e=>{const z=e.target.closest('[data-pw-drop]');if(!z||!e.dataTransfer?.files?.length)return;e.preventDefault();z.classList.remove('is-drag');if(!S.busy)addFiles([...e.dataTransfer.files]);};
  body.onsubmit=async e=>{const sf=e.target.closest('[data-pw-sec]');if(!sf)return;e.preventDefault();
    const fd=new FormData(sf);const br=AB.find(b=>b.id===S.dest);const desc=String(fd.get('desc')||'').trim().slice(0,600);
    const all=AM.filter(m=>(m.branches||[]).includes(S.dest)).map(mediaKey);const shown=new Set(fd.getAll('show'));
    const cfg=JSON.parse(JSON.stringify(Lib.branchCfg||{}));cfg[S.dest]={text:desc&&desc!==L(br?.text)?desc:'',hide:all.filter(k=>!shown.has(k))};
    const res=await Account.sb.from('lib_settings').upsert({key:'branches',value:cfg,updated_at:new Date().toISOString()});if(res.error){console.warn('branches',res.error);toast(pw('fail'));return;}
    Lib.branchCfg=cfg;renderAboutTree();toast(a('secSaved'));};
}
/* ---------- «Предложения»: what readers sent through the idea form (lib_ideas, librarian only) ---------- */
async function admIdeas(body){
  body.innerHTML=`<p class="adm-count">…</p>`;
  const r=await Account.sb.from('lib_ideas').select('*').order('created_at',{ascending:false});
  if(r.error){console.warn('ideas',r.error);body.innerHTML=`<p class="ln-note">${esc(a('ideasFail'))}</p>`;return;}
  let rows=r.data||[];
  const kindName=k=>t({book:'ideaBook',event:'ideaEvent',feature:'ideaFeature'}[k]||'ideaOther');
  const draw=()=>{body.innerHTML=`<p class="ln-lead">${esc(a('ideasLead'))}</p>${rows.length?`<ul class="adm-list">${rows.map(x=>`<li class="adm-row idea-row${x.done?' is-hidden':''}"><span class="adm-main"><span class="adm-badges"><i>${esc(kindName(x.kind))}</i><i>${esc(lnDate(String(x.created_at).slice(0,10)))}</i>${x.done?`<i class="is-new">${esc(a('ideaIsDone'))}</i>`:''}</span><span class="idea-text">${esc(x.text)}</span></span><span class="adm-actions"><button type="button" class="btn btn-quiet btn-sm" data-idea-done="${x.id}">${icon(x.done?'reset':'check')}<span>${esc(a(x.done?'ideaUndo':'ideaDone'))}</span></button><button type="button" class="btn btn-quiet btn-sm is-danger" data-idea-del="${x.id}">${esc(a('del'))}</button></span></li>`).join('')}</ul>`:`<p class="ln-empty">${esc(a('ideasEmpty'))}</p>`}`;};
  draw();
  body.onclick=async e=>{
    const d=e.target.closest('[data-idea-done]'),x=e.target.closest('[data-idea-del]');
    if(d){const row=rows.find(r=>r.id===d.dataset.ideaDone);if(!row)return;const res=await Account.sb.from('lib_ideas').update({done:!row.done}).eq('id',row.id);if(res.error){toast(ln('fail'));return;}row.done=!row.done;draw();}
    if(x){if(!confirm(a('ideaDelAsk')))return;const res=await Account.sb.from('lib_ideas').delete().eq('id',x.dataset.ideaDel);if(res.error){toast(ln('fail'));return;}rows=rows.filter(r=>r.id!==x.dataset.ideaDel);draw();}
  };
}
/* ---------- teacher panel ---------- */
function renderTeacher(arg,params){
  const view=$('#view-teacher');document.title=`${c('pTitle')} — qytaphana69`;
  const gate=msg=>`<div class="wrap page adm"><h1 class="page-title">${c('pTitle')}</h1><p class="page-lead">${msg}</p><div class="empty-actions" style="justify-content:flex-start">${Account.configured()&&!Account.user?`<button type="button" class="btn btn-primary" data-open-auth="login">${t('acctLogin')}</button>`:''}<button type="button" class="btn btn-quiet" data-open-staff>${icon('sliders')}<span>${esc(a('staffBtn'))}</span></button></div></div>`;
  if(!Account.configured()){view.innerHTML=gate(c('noConfig'));return;}
  if(!Account.user){view.innerHTML=gate(c('noUser'));return;}
  if(!isTeacher()){view.innerHTML=gate(c('noRole'));return;}
  if(arg==='edit')return renderListForm(params?.get('id')||'');
  const mine=(Lib.lists||[]).filter(l=>l.owner===Account.user.id||isLibrarian()).sort((x,y)=>x.grade-y.grade);
  view.innerHTML=`<div class="wrap page adm">
    <header class="adm-head"><div><p class="eyebrow">qytaphana69</p><h1 class="page-title">${c('pTitle')}</h1><p class="page-lead">${c('pLead')}</p></div>${isLibrarian()?`<button type="button" class="btn btn-quiet btn-sm adm-exit" data-staff-exit>${icon('arrow-left')}<span>${esc(a('staffExit'))}</span></button>`:''}</header>
    ${isLibrarian()?admTabsHTML('classes'):''}
    <div class="adm-bar"><span></span><a class="btn btn-primary" href="#/teacher/edit">${icon('plus')}<span>${c('newList')}</span></a></div>
    <ul class="adm-list">${mine.length?mine.map(l=>`<li class="adm-row${l.published?'':' is-hidden'}"><span class="cl-badge is-sm"><b>${l.grade}</b>${l.class_letter?`<i>${esc(l.class_letter)}</i>`:''}</span>
      <span class="adm-main"><b>${esc(l.title)}</b><small>${esc(c('books',(l.book_ids||[]).length))}${l.teacher_name?' · '+esc(l.teacher_name):''}</small><span class="adm-badges"><i class="${l.published?'is-new':'is-hid'}">${c(l.published?'published':'draft')}</i></span></span>
      <span class="adm-actions"><a class="btn btn-quiet btn-sm" href="#/teacher/edit?id=${l.id}">${c('edit')}</a>${l.published?`<a class="btn btn-quiet btn-sm" href="#/classes/${l.id}">${c('open')}</a>`:''}<button type="button" class="btn btn-quiet btn-sm is-danger" data-del-list="${l.id}">${c('del')}</button></span></li>`).join(''):`<li class="adm-empty">${c('noLists')}</li>`}</ul></div>`;
  $('.adm-list',view).addEventListener('click',async e=>{const btn=e.target.closest('[data-del-list]');if(!btn)return;const l=Lib.lists.find(x=>x.id===btn.dataset.delList);if(!l||!confirm(c('confirmDel').replace('%s',l.title)))return;
    const res=await Account.sb.from('class_lists').delete().eq('id',l.id);if(res.error){toast(c('fail'));return;}await Lib.load();toast(c('deleted'));});
}
function renderListForm(id){
  const view=$('#view-teacher');const l=(Lib.lists||[]).find(x=>x.id===id)||{grade:5,class_letter:'',title:'',teacher_name:Account.profile?.username||'',note:'',book_ids:[],published:true};
  let sel=(l.book_ids||[]).filter(x=>byId[x]);
  view.innerHTML=`<div class="wrap page adm"><a class="back-link" href="#/teacher">${icon('arrow-left')}<span>${c('pTitle')}</span></a>
    <h1 class="page-title">${esc(l.id?l.title:c('newList'))}</h1>
    <form class="adm-form" novalidate>
      <div class="adm-grid">
        ${fld(c('fGrade'),`<select name="grade">${optList(Array.from({length:11},(_,i)=>[i+1,c('grade',i+1)]),l.grade)}</select>`)}
        ${fld(c('fLetter'),`<input name="letter" maxlength="4" value="${esc(l.class_letter||'')}">`,c('fLetterHint'))}
        ${fld(c('fTitle')+' *',`<input name="title" maxlength="120" placeholder="${esc(c('fTitlePh'))}" value="${esc(l.title||'')}">`)}
        ${fld(c('fTeacher'),`<input name="teacher" maxlength="80" placeholder="${esc(c('fTeacherPh'))}" value="${esc(l.teacher_name||'')}">`)}
      </div>
      ${fld(c('fNote'),`<textarea name="note" rows="3" maxlength="600" placeholder="${esc(c('fNotePh'))}">${esc(l.note||'')}</textarea>`)}
      <fieldset><legend>${c('fBooks')} <span class="tl-count"></span></legend><ol class="tl-sel"></ol>
        <label class="adm-search tl-search">${icon('search')}<input type="search" placeholder="${esc(c('fFind'))}" autocomplete="off"></label><ul class="tl-results"></ul></fieldset>
      <label class="adm-inline adm-pub"><input type="checkbox" name="published" ${l.published?'checked':''}> ${c('fPub')}</label>
      <p class="adm-msg" role="status" aria-live="polite"></p>
      <div class="adm-submit"><button type="submit" class="btn btn-primary">${c('save')}</button><a class="btn btn-quiet" href="#/teacher">${c('cancel')}</a></div>
    </form></div>`;
  const form=$('.adm-form',view),msg=$('.adm-msg',view),selEl=$('.tl-sel',view),resEl=$('.tl-results',view),q=$('.tl-search input',view);
  const row=(b,inner)=>`<span class="adm-cover">${coverHTML(b,{size:'is-xs'})}</span><span class="adm-main"><b>${esc(b.title)}</b><small>${esc(b.author||'')}</small></span>${inner}`;
  const drawSel=()=>{
    $('.tl-count',view).textContent=sel.length?`· ${sel.length}`:'';
    selEl.innerHTML=sel.length?sel.map((id,i)=>`<li class="adm-row">${`<span class="cl-num">${i+1}</span>`}${row(byId[id],`<span class="adm-actions"><button type="button" class="btn btn-quiet btn-sm" data-mv="-1" data-i="${i}" ${i?'':'disabled'} aria-label="${c('up')}">↑</button><button type="button" class="btn btn-quiet btn-sm" data-mv="1" data-i="${i}" ${i<sel.length-1?'':'disabled'} aria-label="${c('down')}">↓</button><button type="button" class="btn btn-quiet btn-sm is-danger" data-rm="${i}">${c('remove')}</button></span>`)}</li>`).join(''):`<li class="adm-empty">${c('noBooks')}</li>`;
  };
  const drawRes=()=>{
    const s=norm(q.value);if(!s){resEl.innerHTML='';return;}
    const found=ALL.filter(b=>b.hay.includes(s)).sort(schoolFirst).slice(0,8);
    resEl.innerHTML=found.map(b=>`<li class="adm-row">${row(b,`<span class="adm-actions">${sel.includes(b.id)?`<span class="tl-in">${icon('check')}${c('added')}</span>`:`<button type="button" class="btn btn-quiet btn-sm" data-add="${b.id}">${icon('plus')}<span>${c('add')}</span></button>`}</span>`)}</li>`).join('')||'<li class="adm-empty">—</li>';
  };
  drawSel();
  q.addEventListener('input',drawRes);q.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault();});
  form.addEventListener('click',e=>{
    const ad=e.target.closest('[data-add]');if(ad){if(sel.length>=60){msg.textContent=c('max');return;}sel.push(ad.dataset.add);drawSel();drawRes();return;}
    const rm=e.target.closest('[data-rm]');if(rm){sel.splice(+rm.dataset.rm,1);drawSel();drawRes();return;}
    const mv=e.target.closest('[data-mv]');if(mv){const i=+mv.dataset.i,j=i+ +mv.dataset.mv;[sel[i],sel[j]]=[sel[j],sel[i]];drawSel();}
  });
  form.addEventListener('submit',async e=>{
    e.preventDefault();const f=new FormData(form);
    const title=String(f.get('title')||'').trim();if(!title){msg.textContent=c('needTitle');return;}
    if(!sel.length){msg.textContent=c('needBooks');return;}
    const btn=$('[type=submit]',form);btn.disabled=true;msg.textContent=c('saving');
    const rowData={grade:Number(f.get('grade')),class_letter:String(f.get('letter')||'').trim().toUpperCase(),title,teacher_name:String(f.get('teacher')||'').trim(),note:String(f.get('note')||'').trim(),book_ids:sel,published:!!f.get('published'),updated_at:new Date().toISOString()};
    try{const res=l.id?await Account.sb.from('class_lists').update(rowData).eq('id',l.id):await Account.sb.from('class_lists').insert(rowData);
      if(res.error)throw res.error;await Lib.load();toast(c('saved'));location.hash='#/teacher';}
    catch(err){console.warn(err);msg.textContent=c('fail');}finally{btn.disabled=false;}
  });
}

/* ================================================================== PROFILE PICTURES
   The reader picks any picture from the gallery. Before upload the site:
   1) crops and shrinks it to 256×256 on a canvas (this also drops hidden photo data such as GPS location);
   2) checks it with an image-safety model (nsfwjs, MobileNetV2, runs in the browser, loaded only here).
   Explicit pictures are refused. If the check can't run, nothing is uploaded. Storage rules: schema.sql §8. */
const AV={
ru:{change:'Сменить аватарку',add:'Поставить аватарку',remove:'Убрать',checking:'Проверяем картинку…',model:'Загружаем проверку картинок (только в первый раз, до 20 секунд)…',uploading:'Сохраняем…',done:'Аватарка обновлена',removed:'Аватарка убрана',
  blocked:'Эту картинку нельзя поставить на аватарку. Выберите другую.',notImage:'Выберите картинку: JPG, PNG или WebP.',tooBig:'Картинка слишком большая — выберите до 15 МБ.',checkFail:'Не получилось проверить картинку. Проверьте интернет и попробуйте ещё раз.',fail:'Не удалось сохранить. Попробуйте ещё раз.',hint:'Любая картинка из галереи. Она проверяется автоматически: неприличные изображения поставить нельзя.'},
kk:{change:'Аватарды ауыстыру',add:'Аватар қою',remove:'Алып тастау',checking:'Суретті тексеріп жатырмыз…',model:'Суретті тексеру жүктелуде (тек алғашқы рет, 20 секундқа дейін)…',uploading:'Сақталуда…',done:'Аватар жаңартылды',removed:'Аватар алынды',
  blocked:'Бұл суретті аватар етіп қоюға болмайды. Басқасын таңдаңыз.',notImage:'Сурет таңдаңыз: JPG, PNG не WebP.',tooBig:'Сурет тым үлкен — 15 МБ-қа дейін таңдаңыз.',checkFail:'Суретті тексеру мүмкін болмады. Интернетті тексеріп, қайталап көріңіз.',fail:'Сақтау мүмкін болмады. Қайталап көріңіз.',hint:'Галереядан кез келген сурет. Ол автоматты түрде тексеріледі: әдепсіз суреттерді қоюға болмайды.'},
en:{change:'Change picture',add:'Add a picture',remove:'Remove',checking:'Checking the picture…',model:'Loading the picture check (first time only, up to 20 seconds)…',uploading:'Saving…',done:'Picture updated',removed:'Picture removed',
  blocked:'This picture can’t be used as a profile picture. Please choose another one.',notImage:'Choose a picture: JPG, PNG or WebP.',tooBig:'The picture is too large — choose one under 15 MB.',checkFail:'Couldn’t check the picture. Check your internet and try again.',fail:'Couldn’t save. Please try again.',hint:'Any picture from your gallery. It is checked automatically: inappropriate pictures can’t be used.'}
};
const av=k=>AV[lang][k]??AV.ru[k];
function avatarInner(cls){
  const p=Account.profile||{},u=Account.user;
  return p.avatar_url?`<img class="${cls}" src="${esc(avatarSrc(p.avatar_url))}" alt="">`:esc((p.username||u?.email||'?').slice(0,1).toUpperCase());
}
let safetyModelP=null;
function loadSafetyModel(){
  if(!safetyModelP){
    const B='https://cdn.jsdelivr.net/npm/nsfwjs@4.4.0/dist/';
    safetyModelP=(async()=>{
      if(!window.nsfwjs)await loadScript(B+'browser/nsfwjs.min.js');
      await loadScript(B+'models/mobilenet_v2/model.min.js');
      await loadScript(B+'models/mobilenet_v2/group1-shard1of1.min.js');
      return window.nsfwjs.load('MobileNetV2');
    })().catch(e=>{safetyModelP=null;throw e;});
  }
  return safetyModelP;
}
/* thresholds are strict on purpose: a false "no" only means picking another picture */
function isUnsafe(pred){
  const p=Object.fromEntries(pred.map(x=>[x.className,x.probability]));
  return (p.Porn||0)>=.3||(p.Hentai||0)>=.4||(p.Sexy||0)>=.45||((p.Porn||0)+(p.Hentai||0)+(p.Sexy||0))>=.55;
}
async function pictureToSquare(file,size=256){
  const bmp=await createImageBitmap(file,{imageOrientation:'from-image'}).catch(async()=>{const img=new Image();img.src=URL.createObjectURL(file);await img.decode();return img;});
  const w=bmp.width,h=bmp.height,s=Math.min(w,h);
  const c=document.createElement('canvas');c.width=c.height=size;
  const g=c.getContext('2d');g.imageSmoothingQuality='high';
  g.drawImage(bmp,(w-s)/2,(h-s)/2,s,s,0,0,size,size);
  return c;
}
async function changeAvatar(file,say){
  if(!file)return;
  if(!/^image\/(jpeg|png|webp|gif|heic|heif)$/i.test(file.type||'')&&!/\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name||''))return say(av('notImage'));
  if(file.size>15*1024*1024)return say(av('tooBig'));
  let canvas;
  try{canvas=await pictureToSquare(file);}catch{return say(av('notImage'));}
  let model;
  try{say(av(safetyModelP?'checking':'model'),'busy');model=await loadSafetyModel();}catch{return say(av('checkFail'));}
  try{say(av('checking'),'busy');if(isUnsafe(await model.classify(canvas)))return say(av('blocked'));}catch{return say(av('checkFail'));}
  say(av('uploading'),'busy');
  try{
    const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.86));
    const uid=Account.user.id,path=`${uid}/${Date.now()}.jpg`;
    const up=await Account.sb.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg',upsert:false});if(up.error)throw up.error;
    const url=Account.sb.storage.from('avatars').getPublicUrl(path).data.publicUrl;
    const old=Account.profile?.avatar_url;
    const res=await Account.sb.from('profiles').update({avatar_url:url}).eq('id',uid);if(res.error)throw res.error;
    Account.profile={...Account.profile,avatar_url:url};
    if(old){const m=old.split('/avatars/')[1];if(m)Account.sb.storage.from('avatars').remove([decodeURIComponent(m)]).catch(()=>{});}
    renderAccountBtn();renderProfile();toast(av('done'));
  }catch(e){console.warn('avatar',e);say(av('fail'));}
}
async function removeAvatar(say){
  const old=Account.profile?.avatar_url;if(!old)return;
  const res=await Account.sb.from('profiles').update({avatar_url:null}).eq('id',Account.user.id);
  if(res.error){say(av('fail'));return;}
  const m=old.split('/avatars/')[1];if(m)Account.sb.storage.from('avatars').remove([decodeURIComponent(m)]).catch(()=>{});
  Account.profile={...Account.profile,avatar_url:null};renderAccountBtn();renderProfile();toast(av('removed'));
}

/* ready-made avatars cut from the «cute animals» wallpapers (assets/avatars) */
const AV_PRESETS=[['red-panda','Красная панда','Қызыл панда','Red panda'],['fox','Лисёнок-пекарь','Наубайшы түлкі','Fox baker'],['capybaras','Капибары','Капибаралар','Capybaras'],['space-cat','Котёнок-космонавт','Ғарышкер мысық','Space kitten'],['axolotl','Аксолотль','Аксолотль','Axolotl'],['owl','Сова в поезде','Пойыздағы үкі','Owl on a train']];
const AVX={ru:{title:'Аватарка',lead:'Выберите зверушку или поставьте своё фото.',own:'Своё фото',ownHint:'из галереи',remove:'По умолчанию',view:'Посмотреть аватарку',edit:'Сменить аватарку'},
  kk:{title:'Аватар',lead:'Жануарды таңдаңыз немесе өз суретіңізді қойыңыз.',own:'Өз суретім',ownHint:'галереядан',remove:'Әдепкі',view:'Аватарды көру',edit:'Аватарды ауыстыру'},
  en:{title:'Profile picture',lead:'Pick an animal or use your own photo.',own:'My photo',ownHint:'from the gallery',remove:'Default',view:'View picture',edit:'Change picture'}};
const avx=k=>AVX[lang][k]??AVX.ru[k];
const avatarSrc=u=>!u?'':u.startsWith('preset:')?`assets/avatars/${u.slice(7).replace(/[^a-z-]/g,'')}.jpg`:u;
function dropUploaded(url){const m=url&&!url.startsWith('preset:')&&url.split('/avatars/')[1];if(m)Account.sb.storage.from('avatars').remove([decodeURIComponent(m)]).catch(()=>{});}
async function setPresetAvatar(id,say){
  const old=Account.profile?.avatar_url,val='preset:'+id;if(old===val){closeAvatarPicker();return;}
  say(av('uploading'),'busy');
  const res=await Account.sb.from('profiles').update({avatar_url:val}).eq('id',Account.user.id);
  if(res.error){say(av('fail'));return;}
  dropUploaded(old);Account.profile={...Account.profile,avatar_url:val};
  closeAvatarPicker();renderAccountBtn();renderProfile();toast(av('done'));
}
let avEl=null;
function closeAvatarPicker(){if(!avEl)return;const el=avEl;avEl=null;el.classList.remove('is-open');setTimeout(()=>el.remove(),200);unlockScroll();}
function openAvatarPicker(){
  closeAvatarPicker();
  const cur=Account.profile?.avatar_url||'';
  const el=document.createElement('div');el.className='wall-layer av-layer';
  el.innerHTML=`<div class="wall-backdrop" data-av-close></div><div class="wall-panel av-panel" role="dialog" aria-modal="true" aria-labelledby="avTitle">
    <button type="button" class="icon-btn wall-x" data-av-close aria-label="${t('close')}">${icon('close')}</button>
    <h2 id="avTitle">${avx('title')}</h2><p class="wall-sub">${avx('lead')}</p>
    <div class="av-grid">
      ${AV_PRESETS.map(([id,ru,kk,en])=>`<button type="button" class="av-tile${cur==='preset:'+id?' is-on':''}" data-preset="${id}"><img src="assets/avatars/${id}.jpg" alt="" loading="lazy"><span>${esc({ru,kk,en}[lang])}</span></button>`).join('')}
      <label class="av-tile av-own"><span class="av-own-ico">${icon('image')}</span><span>${avx('own')}<small>${avx('ownHint')}</small></span><input type="file" accept="image/*" hidden></label>
    </div>
    <p class="prof-avatar-msg av-msg" role="status" aria-live="polite">${esc(av('hint'))}</p>
    ${cur?`<button type="button" class="wall-none" data-av-remove>${avx('remove')}</button>`:''}</div>`;
  document.body.append(el);avEl=el;document.body.classList.add('no-scroll');requestAnimationFrame(()=>el.classList.add('is-open'));
  const msg=$('.av-msg',el);
  const say=(m,state)=>{msg.textContent=m;msg.classList.toggle('is-busy',state==='busy');msg.classList.toggle('is-error',!state);el.classList.toggle('is-busy',state==='busy');};
  el.addEventListener('click',e=>{
    if(el.classList.contains('is-busy'))return;
    if(e.target.closest('[data-av-close]'))return closeAvatarPicker();
    const p=e.target.closest('[data-preset]');if(p)return setPresetAvatar(p.dataset.preset,say);
    if(e.target.closest('[data-av-remove]'))return removeAvatar(say).then(closeAvatarPicker);
  });
  $('.av-own input',el).addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';changeAvatar(f,say).then(()=>{if(Account.profile?.avatar_url!==cur)closeAvatarPicker();});});
  el.addEventListener('keydown',e=>{if(e.key==='Escape')closeAvatarPicker();});
}
function viewAvatar(){
  const src=avatarSrc(Account.profile?.avatar_url);if(!src)return openAvatarPicker();
  const el=document.createElement('div');el.className='av-view';el.setAttribute('role','dialog');el.setAttribute('aria-label',avx('view'));
  el.innerHTML=`<img src="${esc(src)}" alt=""><button type="button" class="icon-btn av-view-x" aria-label="${t('close')}">${icon('close')}</button>`;
  document.body.append(el);requestAnimationFrame(()=>el.classList.add('is-open'));
  const close=()=>{el.classList.remove('is-open');setTimeout(()=>el.remove(),220);removeEventListener('keydown',onKey);};
  const onKey=e=>{if(e.key==='Escape')close();};addEventListener('keydown',onKey);
  el.addEventListener('click',close);
}

/* «О библиотеке» as a tree: the library on top, seven branches (catalog-meta.js → aboutBranches, aboutMedia).
   Instagram videos are embedded only after a press on «Смотреть», so nothing loads from Instagram before that. */
let aboutBranch='library';
const AB=META.aboutBranches||[],AM=META.aboutMedia||[];
const igReelUrl=id=>`https://www.instagram.com/reel/${encodeURIComponent(id)}/`;
function mediaCard(m,i){
  if(m.type==='video')return `<figure class="bm-card bm-video" style="--i:${i}"><div class="bm-video-frame"><video src="${esc(m.src)}" poster="${esc(m.poster||'')}" preload="none" playsinline></video><button type="button" class="bm-video-play" aria-label="${t('vidPlay')}"><span class="bm-reel-cta">${icon('play')}<b>${t('bmWatch')}</b></span></button></div><figcaption><b>${esc(L(m.title))}</b><span class="bm-dur">${t('vidEyebrow')}${m.dur?' · '+esc(m.dur):''}</span></figcaption></figure>`;
  if(m.type==='photo')return `<figure class="bm-card bm-photo" style="--i:${i}"><button type="button" class="bm-photo-btn" data-photo="${esc(m.src)}" aria-label="${esc(L(m.title))}"><img src="${esc(m.src)}" alt="" loading="lazy" decoding="async"></button><figcaption><b>${esc(L(m.title))}</b></figcaption></figure>`;
  return `<figure class="bm-card bm-reel" style="--i:${i}"><div class="bm-reel-frame" data-reel="${esc(m.id)}"><button type="button" class="bm-reel-play"><span class="bm-ig">${icon('insta')}</span><span class="bm-reel-cta">${icon('play')}<b>${t('bmWatch')}</b></span><small>@${esc(m.by||'')}</small></button></div>
    <figcaption><b>${esc(L(m.title))}</b><a href="${igReelUrl(m.id)}" target="_blank" rel="noopener noreferrer">${t('bmOpenIg')}${icon('external')}</a></figcaption></figure>`;
}
/* posts the librarian writes into each section (lib_settings key 'posts', panel tab «Разделы») */
const branchPosts=id=>(Lib.posts||[]).filter(p=>p.branch===id&&p.published!==false).sort((x,y)=>(String(y.date).localeCompare(String(x.date))||String(y.updated_at||'').localeCompare(String(x.updated_at||''))));
const mediaKey=m=>m.id||m.src;
const branchCfg=id=>(Lib.branchCfg||{})[id]||{};
const branchMedia=id=>{const hide=new Set(branchCfg(id).hide||[]);return AM.filter(m=>(m.branches||[]).includes(id)&&!hide.has(mediaKey(m)));};
const branchText=b=>(branchCfg(b.id).text||'').trim()||L(b.text);
const fileKind=(name,type)=>{const e=String(name||'').split('?')[0].split('.').pop().toLowerCase();if(/^image\//.test(type||'')||/^(jpe?g|png|webp|gif|heic|avif)$/.test(e))return 'image';if(/^video\//.test(type||'')||/^(mp4|mov|webm|m4v)$/.test(e))return 'video';return 'doc';};
function postDocs(p){if(!p)return [];const d=Array.isArray(p.docs)?p.docs.slice():[];if(p.doc_url&&!d.some(x=>x.url===p.doc_url))d.unshift({url:p.doc_url,name:p.doc_name||''});if(p.video_url&&fileKind(p.video_url)==='doc'&&!d.some(x=>x.url===p.video_url))d.push({url:p.video_url,name:''});return d;}
const postVideo=p=>p&&p.video_url&&fileKind(p.video_url)==='video'?p.video_url:null;
const docLabel=u=>{const e=(String(u||'').split('?')[0].split('.').pop()||'').toLowerCase();const k={pdf:'PDF',doc:'Word',docx:'Word',ppt:'PowerPoint',pptx:'PowerPoint',xls:'Excel',xlsx:'Excel'}[e];return t('bpDoc').replace('(PDF)',k?`(${k})`:'').trim();};
function postImages(p){if(!p)return [];return (Array.isArray(p.images)&&p.images.length?p.images:(p.image_url?[p.image_url]:[])).filter(Boolean);}
/* any pasted link → {url, name, embed, shape}: YouTube, Instagram, TikTok, Vimeo and Google Drive/Docs open right on the site, the rest become an «Open» button */
function linkInfo(raw){
  raw=String(raw||'').trim();let u=(raw.match(/https?:\/\/[^\s<>"']+/i)||[])[0];if(!u&&/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(raw))u='https://'+raw;if(!u)return null;
  let x;try{x=new URL(u);}catch{return null;}if(!/^https?:$/.test(x.protocol)||!x.hostname.includes('.'))return null;
  const h=x.hostname.replace(/^(www|m)\./,''),p=x.pathname;let m;const r=(name,embed,shape)=>({url:x.href,name,embed,shape});
  if(h==='youtu.be'||/(^|\.)youtube\.com$/.test(h)){const id=h==='youtu.be'?p.slice(1).split('/')[0]:x.searchParams.get('v')||(p.match(/^\/(?:shorts|live|embed)\/([\w-]+)/)||[])[1];if(/^[\w-]{11}$/.test(id||''))return r('YouTube',`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`,/\/shorts\//.test(p)?'tall':'wide');return r('YouTube');}
  if(h==='instagram.com'){m=p.match(/\/(reels?|p|tv)\/([\w-]{5,40})/);return m?r('Instagram',`https://www.instagram.com/${m[1]==='p'?'p':'reel'}/${m[2]}/embed/`,'tall'):r('Instagram');}
  if(/(^|\.)tiktok\.com$/.test(h)){m=p.match(/\/video\/(\d{8,25})/);return m?r('TikTok',`https://www.tiktok.com/embed/v2/${m[1]}`,'tall'):r('TikTok');}
  if(h==='vimeo.com'&&(m=p.match(/^\/(\d{5,12})/)))return r('Vimeo',`https://player.vimeo.com/video/${m[1]}?autoplay=1`,'wide');
  if(h==='drive.google.com'){const id=(p.match(/\/file\/d\/([\w-]{10,})/)||[])[1]||(/^\/(open|uc)$/.test(p)?x.searchParams.get('id'):'');return /^[\w-]{10,}$/.test(id||'')?r('Google Диск',`https://drive.google.com/file/d/${id}/preview`,'doc'):r('Google Диск');}
  if(h==='docs.google.com'){m=p.match(/^\/(document|spreadsheets|presentation)\/d\/([\w-]{15,})/);if(m)return r('Google',`https://docs.google.com/${m[1]}/d/${m[2]}/preview`,'doc');m=p.match(/^\/forms\/d\/e\/([\w-]{15,})/);if(m)return r('Google Forms',`https://docs.google.com/forms/d/e/${m[1]}/viewform?embedded=true`,'doc');}
  return r(h);
}
const postVideos=p=>{if(!p)return [];const v=Array.isArray(p.videos)?p.videos.filter(Boolean):[];return v.length?v:postVideo(p)?[postVideo(p)]:[];};
const postLinks=p=>p?[...new Set([p.video_link,p.link,...(Array.isArray(p.links)?p.links:[])].filter(u=>u&&linkInfo(u)))]:[];
const postDocsHTML=p=>postDocs(p).map(d=>`<a class="bp-doc btn btn-quiet btn-sm" href="${esc(d.url)}" target="_blank" rel="noopener">${icon('book')}<span>${esc(d.name?d.name+' · '+(docLabel(d.url).match(/\((.*)\)/)||['',''])[1]:docLabel(d.url))}</span></a>`).join('');
const postLinksHTML=p=>postLinks(p).map(u=>{const i=linkInfo(u);const out=`<a class="bp-out" href="${esc(i.url)}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>${esc(t('bpOpen'))} · ${esc(i.name)}</span></a>`;
  return i.embed?`<div class="bp-embed"><div class="bp-vlink is-${i.shape}" data-embed="${esc(i.embed)}"><button type="button" class="bp-vplay">${icon('play')}<b>${esc(t(i.shape==='doc'?'bpHere':'bmWatch'))} · ${esc(i.name)}</b></button></div>${out}</div>`:out;}).join('');
function postMediaHTML(p){const imgs=postImages(p);
  const gal=imgs.length?`<div class="bp-gallery${imgs.length===1?' is-one':''}">${imgs.map(u=>`<button type="button" class="bp-photo" data-photo="${esc(u)}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}</div>`:'';
  const vid=postVideos(p).map((v,i)=>`<video class="bp-video" src="${esc(v)}"${p.video_poster&&!i?` poster="${esc(p.video_poster)}"`:''} controls preload="metadata" playsinline></video>`).join('');
  return vid+gal;}
function postCard(p){return `<article class="bp-post"><div class="bp-body"><time datetime="${esc(p.date)}">${esc(fmtDate(p.date,{day:'numeric',month:'long',year:'numeric'}))}</time><h4>${esc(p.title)}</h4>${p.text?`<p>${esc(p.text)}</p>`:''}${postMediaHTML(p)}${postDocsHTML(p)}${postLinksHTML(p)}${isLibrarian()?`<a class="bp-edit" href="#/admin/posts?branch=${esc(p.branch)}&edit=${esc(p.id)}">${icon('sliders')}${esc(t('bpEdit'))}</a>`:''}</div></article>`;}
/* the section cards roll by themselves like «Путь к знаниям»; they stop under the mouse, on touch, on keyboard focus and after a press, and can be swiped */
let lrHold=0;
function rollSections(box){
  let pos=box.scrollLeft,last=0,over=false,seen=false;
  const hold=ms=>{lrHold=Math.max(lrHold,performance.now()+ms);};
  box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true;});box.addEventListener('pointerleave',()=>{over=false;});
  ['touchstart','touchmove','wheel'].forEach(n=>box.addEventListener(n,()=>hold(5000),{passive:true}));
  new IntersectionObserver(es=>{seen=es[es.length-1].isIntersecting;}).observe(box);
  const step=now=>{
    if(!box.isConnected)return;const dt=Math.min(60,now-last);last=now;const w=seen?box.firstElementChild.offsetWidth:0;
    if(w){
      if(now>lrHold&&!over&&!reduced.matches&&!box.querySelector(':focus-visible')){if(Math.abs(box.scrollLeft-pos)>2)pos=box.scrollLeft;pos+=dt*.042;if(pos>=w)pos-=w;box.scrollLeft=pos;}
      else{if(box.scrollLeft>=w&&now>lrHold)box.scrollLeft-=w;pos=box.scrollLeft;}
    }
    requestAnimationFrame(step);};
  requestAnimationFrame(step);
}
function renderAboutTree(){
  const tree=$('#libTree');if(!tree||!AB.length)return;
  const count=id=>branchMedia(id).length+branchPosts(id).length;
  const sub=b=>lang!=='kk'&&b.sub&&b.sub[lang]?b.sub[lang]:'';
  const cap=b=>b.sub?.[lang==='en'?'en':'ru']||'';
  const T3=(kk,ru,en)=>lang==='en'?en:lang==='kk'?kk:ru;
  const card=(b,copy)=>`<button type="button" class="lr-card" data-branch="${b.id}"${copy?' aria-hidden="true" tabindex="-1"':''}><span class="lr-photo"><img src="assets/sections/${b.id}.jpg" alt="" width="720" height="960" decoding="async" draggable="false"></span><span class="lr-tag">${T3('Ақпарат','Информация','Information')}</span>${count(b.id)?`<i class="lr-count">${count(b.id)}</i>`:''}<span class="lr-cap"><b>${esc(b.name)}</b><small>${esc(cap(b))}</small><span class="lr-go"><em class="lr-open">${T3('Ашу','Открыть','Open')}</em><em class="lr-on">${T3('Ашық','Открыто','Opened')}</em>${icon('arrow')}</span></span></button>`;
  const html=`<div class="lt-root"><img src="assets/emblem-69.jpg" alt=""><div><b>Кітапхана 69</b><small>${esc(L(META.school?.libraryOf)||'')}</small></div></div>
    <div class="lr-line"><span class="lr-pill">${icon('alert')}${lang==='en'?'Information sections':lang==='kk'?'Ақпараттық бөлімдер<span class="lr-ru">• Информационные разделы</span>':'<span class="lr-ru">Ақпараттық бөлімдер •</span>Информационные разделы'}</span></div>
    <div class="lr-wrap"><button type="button" class="lr-nav is-prev" data-lr="-1" aria-label="${T3('Алдыңғы','Назад','Previous')}">${icon('arrow-left')}</button><div class="lr-roll" id="lrRoll"><div class="lr-set">${AB.map(b=>card(b)).join('')}</div><div class="lr-set">${AB.map(b=>card(b,1)).join('')}</div></div><button type="button" class="lr-nav is-next" data-lr="1" aria-label="${T3('Келесі','Вперёд','Next')}">${icon('arrow')}</button></div>`;
  if(tree._html!==html){const at=$('#lrRoll')?.scrollLeft||0;tree._html=html;tree.innerHTML=html;const r=$('#lrRoll');r.scrollLeft=at;rollSections(r);}
  $$('#libTree .lr-card').forEach(n=>{const on=n.dataset.branch===aboutBranch;n.classList.toggle('is-on',on);n.setAttribute('aria-pressed',String(on));});
  AB.forEach(b=>{
    const head=$(`[data-branch-head="${b.id}"]`);
    if(head)head.innerHTML=`<div><h3>${esc(b.name)}${sub(b)?` <span>· ${esc(sub(b))}</span>`:''}</h3><p>${esc(branchText(b))}</p>${isLibrarian()?`<div class="bp-admin"><a class="btn btn-primary btn-sm" href="#/admin/posts?branch=${b.id}">${icon('plus')}<span>${esc(t('bpAdd'))}</span></a><a class="btn btn-quiet btn-sm" href="#/admin/posts?branch=${b.id}&focus=section">${icon('sliders')}<span>${esc(t('bpEditSec'))}</span></a></div>`:''}</div>${b.link?`<a class="btn btn-quiet btn-sm" href="${esc(b.link)}" target="_blank" rel="noopener noreferrer">${icon('insta')}<span>Instagram</span></a>`:''}`;
    const box=$(`[data-branch-media="${b.id}"]`);
    if(box){const items=branchMedia(b.id);const posts=branchPosts(b.id);box.innerHTML=(posts.length?`<div class="bp-list">${posts.map(postCard).join('')}</div>`:'')+(items.length?`<div class="bm-grid">${items.map(mediaCard).join('')}</div>`:'')+(!posts.length&&!items.length?`<p class="bp-empty">${esc(t('bpEmpty'))}</p>`:'');}
  });
  $$('#branchPanes .branch-pane').forEach(p=>{p.hidden=p.dataset.pane!==aboutBranch;});
}
function viewPhoto(src){
  const el=document.createElement('div');el.className='ph-view';el.setAttribute('role','dialog');
  el.innerHTML=`<img src="${esc(src)}" alt=""><button type="button" class="icon-btn ph-view-x" aria-label="${t('close')}">${icon('close')}</button>`;
  document.body.append(el);requestAnimationFrame(()=>el.classList.add('is-open'));
  const close=()=>{el.classList.remove('is-open');setTimeout(()=>el.remove(),220);removeEventListener('keydown',onKey);};
  const onKey=e=>{if(e.key==='Escape')close();};addEventListener('keydown',onKey);el.addEventListener('click',close);
}
document.addEventListener('click',e=>{
  const n=e.target.closest('[data-branch]');
  const nv=e.target.closest('[data-lr]');
  if(nv){const r=$('#lrRoll'),w=r.firstElementChild.offsetWidth,d=+nv.dataset.lr;lrHold=performance.now()+6000;if(d<0&&r.scrollLeft<360)r.scrollLeft+=w;else if(d>0&&r.scrollLeft>=w)r.scrollLeft-=w;r.scrollBy({left:d*(r.querySelector('.lr-card').offsetWidth+20),behavior:reduced.matches?'auto':'smooth'});return;}
  if(n){aboutBranch=n.dataset.branch;lrHold=performance.now()+15000;renderAboutTree();
    {const p=$('#branchPanes');if(p)scrollTo({top:p.getBoundingClientRect().top+scrollY-120,behavior:reduced.matches?'auto':'smooth'});}
    return;}
  const ve=e.target.closest('.bp-vplay');if(ve){const box=ve.closest('[data-embed]');box.classList.add('is-playing');box.innerHTML=`<iframe src="${esc(box.dataset.embed)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="video"></iframe>`;return;}
  const vp=e.target.closest('.bm-video-play');
  if(vp){const v=vp.parentElement.querySelector('video');$$('.bm-video video').forEach(o=>{if(o!==v&&!o.paused)o.pause();});v.controls=true;v.style.objectFit='contain';vp.remove();v.play().catch(()=>{});return;}
  const r=e.target.closest('.bm-reel-play');
  if(r){const f=r.closest('[data-reel]');f.classList.add('is-playing');f.innerHTML=`<iframe src="${igReelUrl(f.dataset.reel)}embed/" loading="lazy" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture" title="Instagram"></iframe>`;return;}
  const p=e.target.closest('[data-photo]');if(p)viewPhoto(p.dataset.photo);
});

/* ================================================================== ROUTER */
const PAGES=['catalog','book','collections','collection','favorites','path','profile','admin','classes','teacher'];
let currentRoute={name:'home'},lastRoute=null;const scrollMemo={};
function parseRoute(){
  let h='/';try{h=decodeURI(location.hash.slice(1)||'/');}catch{h=location.hash.slice(1)||'/';}
  const [path,qs]=h.split('?');const parts=path.split('/').filter(Boolean);
  const name=PAGES.includes(parts[0])?parts[0]:'home';
  return {name,arg:parts[1]||'',anchor:name==='home'?(parts[0]||''):'',params:new URLSearchParams(qs||''),key:location.hash};
}
function showView(r){
  $$('.view').forEach(v=>v.hidden=v.dataset.view!==r.name);
  const navKey=r.name==='home'?r.anchor:r.name==='book'?'catalog':r.name==='collection'?'collections':r.name;
  $$('[data-nav]').forEach(a=>{const on=a.dataset.nav===navKey;a.classList.toggle('is-current',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  syncMtabs();
  if(r.name==='catalog'){readFilters(r.params);renderCatalog(false);document.title=`${t('catTitle')} — qytaphana69`;}
  else if(r.name==='book')renderBook(r.arg);
  else if(r.name==='collections')renderCollectionsPage();
  else if(r.name==='collection')renderCollectionPage(r.arg);
  else if(r.name==='favorites')renderFavorites();
  else if(r.name==='path')renderPath(r.arg);
  else if(r.name==='profile')renderProfile();
  else if(r.name==='admin')renderAdmin(r.arg,r.params);
  else if(r.name==='classes')renderClasses(r.arg,r.params);
  else if(r.name==='teacher')renderTeacher(r.arg,r.params);
  else document.title='qytaphana69 — '+t('brandSub').toLowerCase();
}
/* phones: keep the current section tab in view in the strip under the header */
function syncMtabs(){const bar=document.querySelector('.m-tabs');const on=bar&&bar.querySelector('.is-current');if(!on||bar.scrollWidth<=bar.clientWidth)return;bar.scrollTo({left:on.offsetLeft-(bar.clientWidth-on.offsetWidth)/2,behavior:reduced.matches?'auto':'smooth'});}
/* the menu follows the reader while scrolling the home page: news → marathon → about */
const SPY_IDS=['picker','news','marathon','about'];
function setNav(key){$$('[data-nav]').forEach(x=>{const on=x.dataset.nav===key;x.classList.toggle('is-current',on);if(on)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');});syncMtabs();}
let spyF=0;
function scrollSpy(){
  spyF=0;
  if(currentRoute.name!=='home'||document.body.classList.contains('intro')||document.body.classList.contains('menu-open')||document.body.classList.contains('no-scroll')||reader)return;
  const line=innerHeight*0.35;let cur='';
  for(const id of SPY_IDS){const el=document.getElementById(id);if(!el||el.hidden)continue;const r=el.getBoundingClientRect();if(r.top<=line&&r.bottom>line)cur=id;}
  if(cur===currentRoute.anchor)return;
  setNav(cur);
  // keep the address in step, so clicking «Новости» again after scrolling still works
  const h=cur?'#/'+cur:'#/';history.replaceState(null,'',h);currentRoute.anchor=cur;currentRoute.key=h;
}
addEventListener('scroll',()=>{if(!spyF)spyF=requestAnimationFrame(scrollSpy);},{passive:true});
let pendingCover=null,pendingEl=null;
function route(){
  const r=parseRoute();
  if(document.body.classList.contains('intro')&&!(r.name==='home'&&!r.anchor))exitIntro();
  if(currentRoute.key)scrollMemo[currentRoute.name==='book'?currentRoute.key:currentRoute.name]=scrollY;
  const prev=currentRoute;lastRoute=prev;currentRoute=r;
  const sameView=prev.name===r.name&&!['book','collection'].includes(r.name)&&prev.key!==undefined;
  const afterScroll=()=>{
    if(r.name==='home'&&r.anchor){const el=document.getElementById(r.anchor);if(el){el.scrollIntoView({behavior:sameView&&!reduced.matches?'smooth':'auto',block:'start'});return;}}
    if(sameView)return;
    const memo=scrollMemo[r.name];
    scrollTo({top:(prev.name==='book'&&memo!==undefined&&r.name!=='book')?memo:0,behavior:'auto'});
  };
  if(sameView&&r.name==='home'){showView(r);afterScroll();return;}
  const update=()=>{showView(r);afterScroll();observe($(`#view-${r.name}`));
    if(pendingCover){const target=r.name==='book'?$('.bp-cover .cover'):$(`[data-cover="${pendingCover}"]`,$(`#view-${r.name}`));if(target)target.style.viewTransitionName='book-cover';}};
  const canVT=document.startViewTransition&&!reduced.matches&&prev.key!==undefined&&!sameView&&document.visibilityState==='visible';
  if(canVT){
    const fromCover=prev.name==='book'?$('.bp-cover .cover'):(pendingEl&&pendingEl.isConnected?pendingEl:null);
    pendingEl=null;
    if(prev.name==='book'&&!pendingCover)pendingCover=prev.arg;
    if(fromCover)fromCover.style.viewTransitionName='book-cover';
    // safety net: if the browser stalls the transition (e.g. right after the opening animation), switch the page anyway
    let swapped=false;const swap=()=>{if(swapped)return;swapped=true;update();};
    const vt=document.startViewTransition(swap);setTimeout(swap,400);
    vt.ready.catch(()=>{});
    vt.finished.catch(()=>{}).finally(()=>{$$('[style*="view-transition-name"]').forEach(el=>el.style.viewTransitionName='');pendingCover=null;});
  }else{update();$$('[style*="view-transition-name"]').forEach(el=>el.style.viewTransitionName='');pendingCover=null;pendingEl=null;}
  if(r.name!=='home'||!r.anchor)$('#main').focus({preventScroll:true});
  if(reader)closeReader(true);
}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-book]');if(a&&!e.metaKey&&!e.ctrlKey){pendingCover=a.dataset.book;pendingEl=a.querySelector('.cover');}},true);
addEventListener('hashchange',route);

/* ================================================================== INTRO
   The first visit in a browser tab shows only the mockup screen.
   The Kemel Akishev book opens the library; after that the intro block never comes back in this visit. */
const ENTERED_KEY='qytaphana-entered';
const isIntroRoute=()=>{const h=location.hash;return !h||h==='#'||h==='#/';};
let introBusy=false,introTarget=null;
function startIntro(){document.body.classList.add('intro');}
function exitIntro(){document.body.classList.remove('intro','intro-leaving');document.body.classList.add('entered');}
const BOOK_BOX={x:50/690,y:10/590,w:480/690,h:565/590}; // book position inside hero-book.png (same layout as the old hero-art.jpg)
const sparksHTML=n=>Array.from({length:n},(_,i)=>`<i style="--a:${Math.round(i/n*360+Math.random()*18)}deg;--d:${(22+Math.random()*26).toFixed(1)}vmin;--s:${(3+Math.random()*7).toFixed(1)}px;--t:${Math.round(Math.random()*220)}ms"></i>`).join('');
const leafHTML=n=>Array.from({length:n},(_,i)=>`<div class="bo-leaf" data-leaf="${i}"><span></span></div>`).join('');

function openSite(){
  if(introBusy)return;
  const finish=()=>{exitIntro();scrollTo({top:0,behavior:'auto'});observe();if(introTarget){const tg=introTarget;introTarget=null;location.hash=tg;}};
  if(reduced.matches){finish();return;}
  introBusy=true;
  const a=$('.mk-art img').getBoundingClientRect();
  const r={left:a.left+a.width*BOOK_BOX.x,top:a.top+a.height*BOOK_BOX.y,width:a.width*BOOK_BOX.w,height:a.height*BOOK_BOX.h};
  const ov=document.createElement('div');ov.className='book-open';ov.setAttribute('aria-hidden','true');
  ov.innerHTML=`<div class="bo-sun"><span class="bo-rays"></span></div><div class="bo-veil"></div>
    <div class="bo-book" style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"><div class="bo-spread">
      <div class="bo-page" style="font-size:${(r.width/100).toFixed(2)}px">
        <img class="bo-emblem" src="assets/emblem-69.jpg" alt="">
        <span class="bo-welcome">${esc(t('introWelcome'))}</span><b class="bo-name">qytaphana69</b><span class="bo-rule"></span><em class="bo-sub">${esc(t('mkSub'))}</em>
        <span class="bo-shade"></span><span class="bo-glow"></span>
      </div>
      ${leafHTML(4)}
      <div class="bo-cover"><img src="assets/mockup/book-cover.jpg" alt=""><span class="bo-cover-back"><img src="assets/emblem-69.jpg" alt=""></span></div>
    </div></div>
    <div class="bo-sparks">${sparksHTML(26)}</div>
    <button type="button" class="bo-skip">${esc(t('introSkip'))}</button>`;
  document.body.append(ov);document.body.classList.add('intro-leaving');
  const q=s=>$(s,ov),qa=s=>$$(s,ov);
  const book=q('.bo-book'),spread=q('.bo-spread'),cover=q('.bo-cover'),sun=q('.bo-sun'),rays=q('.bo-rays'),veil=q('.bo-veil'),shade=q('.bo-shade'),glow=q('.bo-glow');
  const s=Math.min(innerHeight*.7/r.height,innerWidth*.45/r.width);
  const dx=innerWidth/2-(r.left+r.width/2),dy=innerHeight/2-(r.top+r.height/2);
  const center=`translate(${dx}px,${dy}px) scale(${s}) rotateX(0deg) rotateY(0deg)`;
  const off=.46*r.width*s,k=2.7;
  const io='cubic-bezier(.65,0,.35,1)',soft='cubic-bezier(.45,0,.2,1)',F='forwards';
  const A=(el,kf,o)=>el.animate(kf,Object.assign({fill:F},o));
  const anims=[
    // 1. the book is picked up, then flies to the centre
    A(book,[{transform:'none',filter:'drop-shadow(0 10px 20px rgba(20,25,70,.25))'},
            {transform:'translateY(-18px) scale(1.06) rotateX(7deg) rotateY(-16deg)',filter:'drop-shadow(0 30px 40px rgba(20,25,70,.35))',offset:.34},
            {transform:center,filter:'drop-shadow(0 40px 60px rgba(20,25,70,.35))'}],{duration:1300,easing:io}),
    // 2. golden sun and slow rays behind the book
    A(sun,[{transform:'translate(-50%,-50%) scale(.15)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:1100,delay:250,easing:'cubic-bezier(.2,.8,.2,1)'}),
    A(rays,[{opacity:0,transform:'rotate(0deg)'},{opacity:.7,transform:'rotate(25deg)',offset:.4},{opacity:.5,transform:'rotate(60deg)'}],{duration:2600,delay:1000,easing:'linear'}),
    // 3. the cover swings open, the spread slides to the centre
    A(cover,[{transform:'rotateY(0deg)'},{transform:'rotateY(-9deg)',offset:.12},{transform:'rotateY(-177deg)'}],{duration:1250,delay:1300,easing:soft}),
    A(spread,[{transform:'translateX(0)'},{transform:'translateX(46%)'}],{duration:1250,delay:1300,easing:soft}),
    A(shade,[{opacity:.7},{opacity:0}],{duration:1100,delay:1300,easing:'ease-out'}),
    // 4. a few pages flip after the cover
    ...qa('.bo-leaf').map((l,i)=>A(l,[{transform:`translateZ(${1.6-i*.3}px) rotateY(0deg)`},{transform:`translateZ(${1.6-i*.3}px) rotateY(${-176+i*2.2}deg)`}],{duration:820,delay:1650+i*130,easing:soft})),
    // 5. the title page lights up
    A(q('.bo-emblem'),[{opacity:0,transform:'scale(.6) rotate(-25deg)'},{opacity:1,transform:'scale(1) rotate(0deg)'}],{duration:700,delay:2200,easing:'cubic-bezier(.2,1.3,.3,1)'}),
    ...['.bo-welcome','.bo-name','.bo-rule','.bo-sub'].map((sel,i)=>A(q(sel),[{opacity:0,transform:'translateY(1.4em)'},{opacity:1,transform:'none'}],{duration:600,delay:2350+i*110,easing:'cubic-bezier(.2,.8,.2,1)'})),
    A(glow,[{opacity:0},{opacity:.85}],{duration:700,delay:2950,easing:'ease-in'}),
    // 6. we fly into the page
    A(book,[{transform:center,opacity:1},{transform:`translate(${dx-k*off}px,${dy}px) scale(${s*k})`,opacity:0}],{duration:700,delay:3250,easing:'cubic-bezier(.55,0,.75,.2)'}),
    A(veil,[{opacity:0},{opacity:1}],{duration:500,delay:3300,easing:'ease'})
  ];
  setTimeout(()=>ov.classList.add('is-burst'),1450);
  let done=false;
  const end=()=>{
    if(done)return;done=true;anims.forEach(x=>x.pause());finish();
    const f=ov.animate([{opacity:1},{opacity:0}],{duration:600,easing:'ease',fill:F});
    f.onfinish=()=>{ov.remove();introBusy=false;};
  };
  Promise.all(anims.map(x=>x.finished)).then(end,end);setTimeout(end,9000);
  ov.addEventListener('click',end);
  const onKey=e=>{if(e.key==='Escape'||e.key==='Enter'){end();document.removeEventListener('keydown',onKey);}};document.addEventListener('keydown',onKey);
}
/* show the book and its sun together once the picture has loaded */
{const art=$('.mk-art'),img=art&&$('img',art);if(img){const ready=()=>art.classList.add('is-ready');if(img.complete&&img.naturalWidth)ready();else{img.addEventListener('load',ready,{once:true});img.addEventListener('error',ready,{once:true});}}}
$('.mk-art').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(document.body.classList.contains('intro'))openSite();});
/* on the opening screen the category buttons and the search also open the Kemel Akishev book first */
$('.mk-cats').addEventListener('click',e=>{const l=e.target.closest('a[href]');if(!l||!document.body.classList.contains('intro'))return;e.preventDefault();e.stopPropagation();introTarget=l.getAttribute('href');openSite();},true);
/* the school emblem always brings back the home screen with the Kemel Akishev book */
document.querySelector('.brand-emblem').addEventListener('click',e=>{
  e.preventDefault();if(introBusy)return;
  if(reader)closeReader(true);if(!layer.hidden)closeSearch();toggleMenu(false);
  if(currentRoute.name!=='home'||currentRoute.anchor){history.replaceState(null,'','#/');currentRoute={name:'home',anchor:'',key:'#/',params:new URLSearchParams()};showView(currentRoute);}
  document.body.classList.remove('entered');startIntro();scrollTo({top:0,behavior:'auto'});
});
/* «Рекомендуем прочитать»: a click opens the book with the opening animation, then the reader */
$('#mkCards').addEventListener('click',e=>{
  const a=e.target.closest('.mk-card');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const b=byId[a.dataset.book];if(!b)return;e.preventDefault();e.stopPropagation();
  const open=()=>{
    if(document.body.classList.contains('intro'))exitIntro();
    if(!b.readable){location.hash='#/book/'+b.id;return;}
    if(b.kind==='school'||b.localFile)openReader(b);else if(b.schoolTwin)openReader(byNum(b.schoolTwin));else if(b.ws||b.wsRu)openWsReader(b,lang==='ru'&&b.wsRu?'ru':'orig');else openEmbedReader(b);
  };
  openBookFx(b,a.querySelector('.cover'),open);
},true);

/* ================================================================== BOOK OPENING (any book → reader) */
function coverFor(b,btn){
  const local=btn&&(btn.closest('.bp-grid')?$('.bp-cover .cover'):btn.closest('.pick-inner')?$('.pick-cover .cover'):null);
  if(local)return local;
  return $$(`[data-cover="${b.id}"]`).find(el=>{const r=el.getBoundingClientRect();return r.width>20&&r.bottom>0&&r.top<innerHeight;})||null;
}
function openBookFx(b,src,done){
  const r=src&&src.getBoundingClientRect();
  if(reduced.matches||!r||r.width<20){done();return;}
  const ov=document.createElement('div');ov.className='read-open';ov.setAttribute('aria-hidden','true');
  ov.innerHTML=`<div class="ro-veil"></div><div class="ro-book" style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"><div class="ro-spread">
    <div class="ro-page" style="font-size:${(r.width/100).toFixed(2)}px"><small>qytaphana69</small><b>${esc(b.title)}</b><em>${esc(b.author||'')}</em><span class="ro-lines"></span></div>
    <div class="ro-leaf"></div><div class="ro-leaf"></div>
    <div class="ro-cover">${coverHTML(b,{eager:true})}<span class="ro-back"></span></div>
  </div></div>`;
  document.body.append(ov);
  const q=s=>$(s,ov);
  const book=q('.ro-book'),spread=q('.ro-spread'),cover=q('.ro-cover'),veil=q('.ro-veil');
  const s=Math.min(innerHeight*.62/r.height,innerWidth*.44/r.width);
  const dx=innerWidth/2-(r.left+r.width/2),dy=innerHeight/2-(r.top+r.height/2);
  const center=`translate(${dx}px,${dy}px) scale(${s})`;const off=.48*r.width*s,k=2.5;
  const soft='cubic-bezier(.45,0,.2,1)',F='forwards',A=(el,kf,o)=>el.animate(kf,Object.assign({fill:F},o));
  const anims=[
    A(veil,[{opacity:0},{opacity:1}],{duration:450,easing:'ease'}),
    A(book,[{transform:'none'},{transform:`translate(${dx*.5}px,${dy*.5-12}px) scale(${1+(s-1)*.5}) rotateY(-12deg) rotateX(5deg)`,offset:.45},{transform:center}],{duration:700,easing:'cubic-bezier(.65,0,.35,1)'}),
    A(cover,[{transform:'rotateY(0deg)'},{transform:'rotateY(-178deg)'}],{duration:850,delay:650,easing:soft}),
    A(spread,[{transform:'translateX(0)'},{transform:'translateX(48%)'}],{duration:850,delay:650,easing:soft}),
    ...$$('.ro-leaf',ov).map((l,i)=>A(l,[{transform:'rotateY(0deg)'},{transform:`rotateY(${-176+i*2}deg)`}],{duration:650,delay:850+i*120,easing:soft})),
    A(q('.ro-page'),[{filter:'brightness(.85)'},{filter:'brightness(1)'}],{duration:700,delay:650}),
    A(book,[{transform:center,opacity:1},{transform:`translate(${dx-k*off}px,${dy}px) scale(${s*k})`,opacity:0}],{duration:520,delay:1550,easing:'cubic-bezier(.55,0,.75,.2)'})
  ];
  let opened=false;const go=()=>{if(opened)return;opened=true;done();};
  setTimeout(go,1700);
  Promise.all(anims.map(x=>x.finished)).then(()=>{go();ov.animate([{opacity:1},{opacity:0}],{duration:300,fill:F}).onfinish=()=>ov.remove();},()=>{go();ov.remove();});
  ov.addEventListener('click',()=>{anims.forEach(x=>x.finish());});
}


/* ================================================================== wallpapers */
const WALL_KEY='kitaphana-wallpaper';
const WALL_GROUPS=[
  {id:'a',name:{ru:'Обои со зверушками',kk:'Жануарлар тұсқағаздары',en:'Cute animals'},items:[
    ['a-night-library','Ночная библиотека','Түнгі кітапхана','Night library','a-night-library-full'],
    ['a-fox-bakery','Лисья пекарня','Түлкі наубайханасы','Fox bakery'],
    ['a-capybaras','Капибары у реки','Өзен жағасындағы капибаралар','Capybaras by the river'],
    ['a-space-cats','Коты в космосе','Ғарыштағы мысықтар','Cats in space'],
    ['a-axolotls','Аксолотли','Аксолотльдер','Axolotls'],
    ['a-owl-train','Совиный поезд','Үкі пойызы','Owl train']]},
  {id:'j',name:{ru:'Младшие классы',kk:'Бастауыш сыныптар',en:'Junior grades'},items:[
    ['j-forest','Лесная сказка','Орман ертегісі','Forest tale'],
    ['j-clouds','Облака','Бұлттар','Clouds'],
    ['j-space','Космос','Ғарыш','Space'],
    ['j-honey','Медовый день','Балды күн','Honey day'],
    ['j-sea','Морское приключение','Теңіз саяхаты','Sea adventure'],
    ['j-berries','Ягодная поляна','Жидек алаңы','Berry meadow']]},
  {id:'m',name:{ru:'Средние классы',kk:'Орта сыныптар',en:'Middle grades'},items:[
    ['m-comics','Комикс','Комикс','Comics'],
    ['m-star-map','Звёздная карта','Жұлдыз картасы','Star map'],
    ['m-topography','Топография','Топография','Topography'],
    ['m-pixels','Пиксели','Пиксельдер','Pixels'],
    ['m-sketchbook','Скетчбук','Скетчбук','Sketchbook'],
    ['m-mountains','Горы','Таулар','Mountains']]},
  {id:'s',name:{ru:'Старшие классы и взрослые',kk:'Жоғары сыныптар мен ересектер',en:'Seniors & adults'},items:[
    ['s-paper','Бумага','Қағаз','Paper'],
    ['s-typography','Типографика','Типографика','Typography'],
    ['s-botany','Ботаника','Ботаника','Botany'],
    ['s-architecture','Архитектура','Сәулет','Architecture'],
    ['s-kz-ornament','Казахский орнамент','Қазақ ою-өрнегі','Kazakh ornament'],
    ['s-ink-evening','Чернильный вечер','Сия кеші','Ink evening']]}
];
const WALLS=WALL_GROUPS.flatMap(g=>g.items.map(([id,ru,kk,en,full])=>({id,group:g.id,name:{ru,kk,en},thumb:`assets/wallpapers/${id}.jpg`,src:`assets/wallpapers/4k/${full||id}.jpg`})));
function applyWall(id){
  const w=WALLS.find(x=>x.id===id);
  document.body.classList.toggle('has-wall',!!w);
  if(w){document.body.style.setProperty('--wall',`url("${w.src}")`);document.body.style.setProperty('--wall-m',`url("${w.src.replace('/4k/','/m/')}")`);}else{document.body.style.removeProperty('--wall');document.body.style.removeProperty('--wall-m');}
  document.body.dataset.wallGroup=w?w.group:'';
}
/* ---------- site version: kids (bright, wallpapers) or adult (calm, no wallpapers) ---------- */
const MODE_KEY='kitaphana-mode-2',KIDS_DEFAULT_WALL='a-fox-bakery';
const KIDS_WALL_GROUPS=WALL_GROUPS.filter(g=>g.id!=='s');
let siteMode=store.get(MODE_KEY,'')==='kids'?'kids':'adult'; // the site opens in the adult version; kids only after it was chosen in «Оформление»
function applyMode(m){
  siteMode=m==='adult'?'adult':'kids';
  document.body.classList.toggle('mode-kids',siteMode==='kids');document.body.classList.toggle('mode-adult',siteMode==='adult');
  if(siteMode==='adult')applyWall('');
  else{const w=store.get(WALL_KEY,'__unset');applyWall(w==='__unset'?KIDS_DEFAULT_WALL:w);}
  $$('[data-mode]').forEach(b=>{const on=b.dataset.mode===siteMode;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));});
}
function setMode(m){store.set(MODE_KEY,m==='adult'?'adult':'kids');applyMode(m);}
applyMode(siteMode);
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-mode]');if(!b)return;
  // choosing a version only changes the look; the library opens when the reader taps the book
  e.preventDefault();setMode(b.dataset.mode);
});
let wallEl=null;
function closeWalls(){if(!wallEl)return;const el=wallEl;wallEl=null;el.classList.remove('is-open');setTimeout(()=>el.remove(),200);unlockScroll();$('#wallBtn')?.focus();}
function openWalls(){
  closeWalls();
  const cur=store.get(WALL_KEY,'');
  let tab=(WALLS.find(x=>x.id===cur&&x.group!=='s')||{group:'a'}).group;
  const el=document.createElement('div');el.className='wall-layer';
  const modeBtn=(m,ic)=>`<button type="button" class="mode-card${siteMode===m?' is-on':''}" data-mode="${m}" aria-pressed="${siteMode===m}"><span class="mode-ico">${icon(ic)}</span><span><b>${t(m==='kids'?'modeKids':'modeAdult')}</b>${m==='kids'?`<small>${t('modeKidsSub')}</small>`:''}</span></button>`;
  el.innerHTML=`<div class="wall-backdrop" data-wall-close></div><div class="wall-panel" role="dialog" aria-modal="true" aria-labelledby="wallTitle">
    <button type="button" class="icon-btn wall-x" data-wall-close aria-label="${t('close')}">${icon('close')}</button>
    <h2 id="wallTitle">${t('modeTitle')}</h2><p class="wall-sub">${t('modeChoose')}</p>
    <div class="mode-switch" role="group">${modeBtn('adult','columns')}${modeBtn('kids','star')}</div>
    <div class="wall-kids">
      <h3 class="wall-h">${t('wallTitle')}</h3>
      <div class="wall-tabs" role="tablist">${KIDS_WALL_GROUPS.map(g=>`<button type="button" role="tab" data-wtab="${g.id}">${esc(g.name[lang])}</button>`).join('')}</div>
      <div class="wall-grid" role="radiogroup" aria-labelledby="wallTitle"></div>
      <button type="button" class="wall-none" data-wall="">${t('wallNone')}</button>
    </div></div>`;
  document.body.append(el);wallEl=el;document.body.classList.add('no-scroll');requestAnimationFrame(()=>el.classList.add('is-open'));
  const grid=$('.wall-grid',el);
  function draw(){
    el.classList.toggle('is-adult',siteMode==='adult');
    let sel=store.get(WALL_KEY,'__unset');if(sel==='__unset')sel=KIDS_DEFAULT_WALL;
    $$('[data-wtab]',el).forEach(b=>b.setAttribute('aria-selected',String(b.dataset.wtab===tab)));
    grid.innerHTML=WALLS.filter(w=>w.group===tab).map(w=>`<button type="button" class="wall-tile${w.id===sel?' is-on':''}" role="radio" aria-checked="${w.id===sel}" data-wall="${w.id}"><span class="wall-img"><img src="${w.thumb}" alt="" loading="lazy"></span><b>${esc(w.name[lang])}</b></button>`).join('');
    $('.wall-none',el).classList.toggle('is-on',!sel);
  }
  draw();
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-wall-close]'))return closeWalls();
    if(e.target.closest('[data-mode]')){setTimeout(draw,0);return;}
    const tb=e.target.closest('[data-wtab]');if(tb){tab=tb.dataset.wtab;draw();return;}
    const w=e.target.closest('[data-wall]');if(w&&siteMode==='kids'){store.set(WALL_KEY,w.dataset.wall);applyWall(w.dataset.wall);draw();}
  });
  el.addEventListener('keydown',e=>{if(e.key==='Escape')closeWalls();});
  $('[aria-selected="true"]',el)?.focus();
}
$('#wallBtn')?.addEventListener('click',openWalls);

/* ================================================================== language */
function setLang(l){
  lang=l;store.set('kitaphana-lang',l);applyText();renderAll();
  if(currentRoute.name!=='home')showView(currentRoute);
  if(!layer.hidden)renderSearch();
  $$('[data-reveal]').forEach(el=>el.classList.add('is-in'));
}
function renderAll(){
  renderContinue();
  renderRecommend();renderBookOfDay();renderArrivals();renderTrending();renderCollectionsPreview();renderProgram();renderGenres();
  buildPickerForm();renderPicker();renderNews();renderAbout();renderAboutTree();buildCatalogChrome();buildTimerControls();renderMarathonStats();timerLabels();paintTimer();updateFavUI();
}

/* ================================================================== boot */
applyText();renderAll();setupHeroDepth();restoreTimer();
addEventListener('resize',moveInk,{passive:true});
if(document.fonts?.ready)document.fonts.ready.then(moveInk);
// every time the site is opened or reloaded it starts with the Kemel Akishev book;
// inside the site (links, logo) the intro never comes back. A deep link opens after the animation.
if(!isIntroRoute()){introTarget=location.hash;history.replaceState(null,'','#/');}
if('scrollRestoration' in history)history.scrollRestoration='manual';
startIntro();scrollTo(0,0);
Account.init();
route();observe();
setInterval(()=>{renderAbout();renderMarathonStats();},60000);
// keep favourites, marathon and timer in sync across tabs
addEventListener('storage',e=>{if(e.key===FAV_KEY)updateFavUI();if(e.key===MARATHON_KEY)renderMarathonStats();});
})();

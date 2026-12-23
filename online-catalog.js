/* Curated external online shelf. These are links to source libraries, not files hosted by this project. */
const onlineBook=(group,title,author,query,source='Project Gutenberg',url=null,language='EN')=>({
  id:`online-${group}-${title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`,
  group,title,author,onlineOnly:true,resource:false,language,source,
  url:url||`https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(query||title)}`,
  ...((source==='Project Gutenberg'&&(url||'').match(/^https:\/\/www\.gutenberg\.org\/ebooks\/(\d+)$/))?{cover:(()=>{const id=(url||'').match(/ebooks\/(\d+)$/)[1];return `https://www.gutenberg.org/cache/epub/${id}/pg${id}.cover.medium.jpg`;})()}:{})
});
const adebi=(group,title,author,url)=>onlineBook(group,title,author,title,'Әдебиет порталы',url,'KK');
const resourceOnline=(group,title,author,source,url,language='KZ')=>({...onlineBook(group,title,author,title,source,url,language),resource:true});
const oqu=(group,title)=>resourceOnline(group,title,'Қазақстандық цифрлық кітапхана','OQU · Ұлттық цифрлық кітапхана','https://oqu.com.kz/ru','KZ');
const wikisource=(group,title,author)=>onlineBook(group,title,author,title,'Викитека',`https://ru.wikisource.org/w/index.php?search=${encodeURIComponent(title)}`,'RU');
const officialTextbook=(group,title)=>onlineBook(group,title,'Қазақстан Республикасы Оқу-ағарту министрлігінің электрондық оқулықтар тізімі',title,'Gov.kz · ресми тізім','https://www.gov.kz/org/edu/documents/details/892700?lang=ru','KZ');
window.ONLINE_CATALOG=[
  // I. Fairy tales (10)
  adebi('I-kz','Қазақ ертегілері','Қазақ халық ауыз әдебиеті','https://adebiportal.kz/kz/books/view/qazaq-ertegileri__1130'),
  onlineBook('I-ru','Russian Fairy Tales: A Choice Collection','Alexander Afanasyev','Russian Fairy Tales Afanasyev','Project Gutenberg','https://www.gutenberg.org/ebooks/22373','EN'),
  onlineBook('I-ru','Russian Fairy Tales from the Skazki of Polevoi','Alexander Polevoi','Russian Fairy Tales Polevoi'),
  onlineBook('I-world',"Grimms’ Fairy Tales",'Jacob and Wilhelm Grimm','Grimms Fairy Tales','Project Gutenberg','https://www.gutenberg.org/ebooks/2591'),
  onlineBook('I-world','The Red Fairy Book','Andrew Lang','The Red Fairy Book','Project Gutenberg','https://www.gutenberg.org/ebooks/540'),
  onlineBook('I-world',"Alice’s Adventures in Wonderland",'Lewis Carroll','Alice Adventures in Wonderland','Project Gutenberg','https://www.gutenberg.org/ebooks/11'),
  onlineBook('I-world','The Adventures of Pinocchio','Carlo Collodi','Adventures of Pinocchio','Project Gutenberg','https://www.gutenberg.org/ebooks/500'),
  onlineBook('I-world','The Wonderful Wizard of Oz','L. Frank Baum','Wonderful Wizard of Oz','Project Gutenberg','https://www.gutenberg.org/ebooks/55'),
  onlineBook('I-world','Aesop’s Fables','Aesop','Aesop Fables'),
  onlineBook('I-world','English Fairy Tales','Joseph Jacobs','English Fairy Tales'),
  // II. Fiction (24)
  adebi('II-kazakh','Абай жолы · 1-кітап','Мұхтар Әуезов','https://adebiportal.kz/kz/books/view/abai_zholi_1_kitap__603'),
  adebi('II-kazakh','Міржақып Дулатов шығармалары','Міржақып Дулатұлы','https://adebiportal.kz/kz/books/view/390'),
  adebi('II-kazakh','«Жас тұлпар» дүбірі','Әміржан Әлпейісов','https://adebiportal.kz/kz/books/view/zas-tulpar-dubiri-azattyq-ansagan-saryarqa-qasqyn-suyr__4046'),
  adebi('II-kazakh','Алты томдық шығармалар жинағы · 2-том','Жүсіпбек Аймауытов','https://adebiportal.kz/kz/books/view/955'),
  adebi('II-kazakh','Абайдың қара сөздері','Абай','https://adebiportal.kz/kz/books/view/abaidyn-qara-sozderi__827'),
  adebi('II-kazakh','Шығармалары · 2-том','Тәкен Әлімқұлов','https://adebiportal.kz/kz/books/view/sygarmalary-2-tom__964'),
  adebi('II-kazakh','Шығармалар · 2-том','Сафуан Шаймерденов','https://adebiportal.kz/kz/books/view/sygarmalary-2-tom__888'),
  adebi('II-kazakh','Тар кезең','Қажығали Мұханбетқалиұлы','https://adebiportal.kz/kz/books/view/tar-kezen__2727'),
  wikisource('II-russian','Война и мир','Лев Толстой'),
  wikisource('II-russian','Анна Каренина','Лев Толстой'),
  wikisource('II-russian','Преступление и наказание','Фёдор Достоевский'),
  wikisource('II-russian','Братья Карамазовы','Фёдор Достоевский'),
  wikisource('II-russian','Мёртвые души','Николай Гоголь'),
  wikisource('II-russian','Вишнёвый сад','Антон Чехов'),
  onlineBook('II-foreign','Pride and Prejudice','Jane Austen','Pride and Prejudice','Project Gutenberg','https://www.gutenberg.org/ebooks/1342'),
  onlineBook('II-foreign','The Adventures of Sherlock Holmes','Arthur Conan Doyle','Adventures of Sherlock Holmes','Project Gutenberg','https://www.gutenberg.org/ebooks/108'),
  onlineBook('II-foreign','The Secret Garden','Frances Hodgson Burnett','The Secret Garden','Project Gutenberg','https://www.gutenberg.org/ebooks/113'),
  onlineBook('II-foreign','Little Women','Louisa May Alcott','Little Women','Project Gutenberg','https://www.gutenberg.org/ebooks/514'),
  onlineBook('II-foreign','Treasure Island','Robert Louis Stevenson','Treasure Island','Project Gutenberg','https://www.gutenberg.org/ebooks/120'),
  onlineBook('II-foreign','The Jungle Book','Rudyard Kipling','The Jungle Book','Project Gutenberg','https://www.gutenberg.org/ebooks/236'),
  onlineBook('II-foreign','A Christmas Carol','Charles Dickens','A Christmas Carol','Project Gutenberg','https://www.gutenberg.org/ebooks/46'),
  onlineBook('II-foreign','The Call of the Wild','Jack London','Call of the Wild','Project Gutenberg','https://www.gutenberg.org/ebooks/215'),
  onlineBook('II-foreign','Around the World in Eighty Days','Jules Verne','Around the World in Eighty Days','Project Gutenberg','https://www.gutenberg.org/ebooks/103'),
  onlineBook('II-foreign','The Time Machine','H. G. Wells','The Time Machine','Project Gutenberg','https://www.gutenberg.org/ebooks/35'),
  onlineBook('II-foreign','Anne of Green Gables','L. M. Montgomery','Anne of Green Gables','Project Gutenberg','https://www.gutenberg.org/ebooks/45'),
  onlineBook('II-foreign','Black Beauty','Anna Sewell','Black Beauty','Project Gutenberg','https://www.gutenberg.org/ebooks/271'),
  onlineBook('II-foreign','The Hound of the Baskervilles','Arthur Conan Doyle','Hound of the Baskervilles','Project Gutenberg','https://www.gutenberg.org/ebooks/2852'),
  onlineBook('II-foreign','The Wind in the Willows','Kenneth Grahame','Wind in the Willows','Project Gutenberg','https://www.gutenberg.org/ebooks/289'),
  onlineBook('II-foreign','The Prince and the Pauper','Mark Twain','Prince and the Pauper','Project Gutenberg','https://www.gutenberg.org/ebooks/1837'),
  onlineBook('II-foreign','The Railway Children','Edith Nesbit','The Railway Children','Project Gutenberg','https://www.gutenberg.org/ebooks/1874'),
  // III. Online reference books (12)
  onlineBook('III-dictionary','A Dictionary of the English Language','Samuel Johnson','Samuel Johnson dictionary'),
  onlineBook('III-dictionary','A Dictionary of Music and Musicians','George Grove','Dictionary of Music and Musicians'),
  onlineBook('III-dictionary','Dictionary of Greek and Roman Antiquities','William Smith','Dictionary Greek Roman Antiquities'),
  onlineBook('III-dictionary','The Century Dictionary','William Dwight Whitney','The Century Dictionary'),
  onlineBook('III-encyclopedia','Encyclopaedia Britannica · public-domain editions','Various authors','Encyclopaedia Britannica'),
  onlineBook('III-encyclopedia','The New Student’s Reference Work','Chandler B. Beach','New Students Reference Work'),
  onlineBook('III-encyclopedia','The Catholic Encyclopedia','Various authors','Catholic Encyclopedia'),
  onlineBook('III-encyclopedia','The Nuttall Encyclopaedia','Rev. James Wood','Nuttall Encyclopaedia'),
  onlineBook('III-reference','The Outline of History','H. G. Wells','The Outline of History'),
  onlineBook('III-reference','Bulfinch’s Mythology','Thomas Bulfinch','Bulfinch Mythology'),
  onlineBook('III-reference','A Short History of the World','H. G. Wells','A Short History of the World'),
  onlineBook('III-reference','The Story of Mankind','Hendrik Willem van Loon','The Story of Mankind'),
  // IV. Digital periodical archives (4)
  {...adebi('IV-newspaper','«Қазақ» газеті · цифрлық топтама','«Қазақ» газетінің редакциясы','https://adebiportal.kz/kz/books/view/qazaq-gazeti__4189'),resource:true},
  resourceOnline('IV-magazine','The Atlantic Monthly · archive','Various authors','Project Gutenberg','https://www.gutenberg.org/ebooks/search/?query=The%20Atlantic%20Monthly','EN'),
  resourceOnline('IV-magazine','St. Nicholas Magazine · archive','Various authors','Project Gutenberg','https://www.gutenberg.org/ebooks/search/?query=St%20Nicholas%20Magazine','EN'),
  resourceOnline('IV-newspaper','Chronicling America · historical newspapers','Library of Congress','Library of Congress','https://www.loc.gov/newspapers/','EN'),
  // V. School textbooks and learning books (10)
  oqu('V-kazakh','Қазақ тілі · электронды оқулықтар'),
  oqu('V-kazakh','Қазақ әдебиеті · электронды оқулықтар'),
  oqu('V-kazakh','Қазақстан тарихы · электронды оқулықтар'),
  oqu('V-kazakh','Математика · қазақ тілінде'),
  oqu('V-kazakh','Жаратылыстану · қазақ тілінде'),
  oqu('V-russian','Русский язык · электронные учебники'),
  oqu('V-russian','Русская литература · электронные учебники'),
  oqu('V-russian','История Казахстана · на русском языке'),
  oqu('V-russian','Математика · на русском языке'),
  resourceOnline('V-russian','Официальный перечень электронных учебников · 1–11 классы','Министерство просвещения Республики Казахстан','Gov.kz · официальный список','https://www.gov.kz/org/edu/documents/details/353117?lang=ru','KZ'),
  onlineBook('II-kazakh','Көшім бала','Ж. Кәрменов','Көшім бала','Қазақстандық Ұлттық Электронды Кітапхана','https://kazneb.kz/kk/bookView/view?brId=1693664&simple=true','KK')
];

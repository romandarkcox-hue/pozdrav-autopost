{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const goal = (g, p) => { try { if (window.ym) ym(114872900, 'reachGoal', g, p); } catch (e) {} };  // цели Яндекс.Метрики

  /* ---------- Данные ---------- */
  const SECTIONS = [
    ['otkrytki/s-novym-godom-mame', 'Открытки с Новым годом маме', 'открытка картинка с Новым годом маме', 'prazdniki'], ['otkrytki/s-novym-godom-roditelyam', 'Открытки с Новым годом родителям', 'открытка картинка с Новым годом родителям', 'prazdniki'], ['otkrytki/s-novym-godom-lyubimomu', 'Открытки с Новым годом любимому', 'открытка картинка с Новым годом любимому', 'prazdniki'], ['otkrytki/s-novym-godom-lyubimoy', 'Открытки с Новым годом любимой', 'открытка картинка с Новым годом любимой', 'prazdniki'], ['otkrytki/s-novym-godom-druzyam', 'Открытки с Новым годом друзьям', 'открытка картинка с Новым годом друзьям', 'prazdniki'], ['otkrytki/s-novym-godom-kollegam', 'Открытки с Новым годом коллегам', 'открытка картинка с Новым годом коллегам', 'prazdniki'], ['otkrytki/s-novym-godom-rukovoditelyu', 'Открытки с Новым годом руководителю', 'открытка картинка с Новым годом руководителю', 'prazdniki'], ['otkrytki/s-novym-godom-detyam', 'Открытки с Новым годом детям', 'открытка картинка с Новым годом детям', 'prazdniki'], ['otkrytki/s-rozhdestvom', 'Открытки с Рождеством', 'открытка картинка с Рождеством', 'prazdniki'], ['otkrytki/so-starym-novym-godom', 'Открытки со Старым Новым годом', 'открытка картинка со Старым Новым годом', 'prazdniki'], ['prazdniki/novyy-god/kollegam', 'Новый год — коллегам', 'новый год новогодние поздравления коллегам', 'kollege'], ['prazdniki/novyy-god/rukovoditelyu', 'Новый год — руководителю', 'новый год новогодние поздравления руководителю', 'rukovoditelyu'], ['prazdniki/novyy-god/roditelyam', 'Новый год — родителям', 'новый год новогодние поздравления родителям', 'pape'], ['prazdniki/novyy-god/mame', 'Новый год — маме', 'новый год новогодние поздравления маме', 'mame'], ['prazdniki/novyy-god/lyubimomu', 'Новый год — любимому', 'новый год новогодние поздравления любимому', 'muzhu'], ['prazdniki/novyy-god/lyubimoy', 'Новый год — любимой', 'новый год новогодние поздравления любимой', 'zhene'], ['prazdniki/novyy-god/druzyam', 'Новый год — друзьям', 'новый год новогодние поздравления друзьям', 'drugu'], ['prazdniki/novyy-god/detyam', 'Новый год — детям', 'новый год новогодние поздравления детям', 'rebenku'],
    ['otkrytki', 'Открытки', 'открытки картинки открытка', 'cake'], ['otkrytki/mame', 'Открытки маме', 'открытка картинка маме', 'mame'], ['otkrytki/pape', 'Открытки папе', 'открытка картинка папе', 'pape'], ['otkrytki/muzhu', 'Открытки мужу', 'открытка картинка мужу', 'muzhu'], ['otkrytki/zhene', 'Открытки жене', 'открытка картинка жене', 'zhene'], ['otkrytki/sestre', 'Открытки сестре', 'открытка картинка сестре', 'sestre'], ['otkrytki/bratu', 'Открытки брату', 'открытка картинка брату', 'bratu'], ['otkrytki/docheri', 'Открытки дочери', 'открытка картинка дочери', 'docheri'], ['otkrytki/synu', 'Открытки сыну', 'открытка картинка сыну', 'synu'], ['otkrytki/babushke', 'Открытки бабушке', 'открытка картинка бабушке', 'babushke'], ['otkrytki/podruge', 'Открытки подруге', 'открытка картинка подруге', 'podruge'], ['otkrytki/drugu', 'Открытки другу', 'открытка картинка другу', 'drugu'], ['otkrytki/devushke', 'Открытки девушке', 'открытка картинка девушке', 'devushke'], ['otkrytki/parnyu', 'Открытки парню', 'открытка картинка парню', 'parnyu'], ['otkrytki/zhenshchine', 'Открытки женщине', 'открытка картинка женщине', 'zhenshchine'], ['otkrytki/muzhchine', 'Открытки мужчине', 'открытка картинка мужчине', 'muzhchine'], ['otkrytki/kollege', 'Открытки коллеге', 'открытка картинка коллеге', 'kollege'], ['otkrytki/rukovoditelyu', 'Открытки руководителю', 'открытка картинка руководителю', 'rukovoditelyu'], ['otkrytki/s-yubileem-30', 'Открытки с юбилеем 30 лет', 'открытка картинка с юбилеем 30 лет', 'yubiley'], ['otkrytki/s-yubileem-40', 'Открытки с юбилеем 40 лет', 'открытка картинка с юбилеем 40 лет', 'yubiley'], ['otkrytki/s-yubileem-50', 'Открытки с юбилеем 50 лет', 'открытка картинка с юбилеем 50 лет', 'yubiley'], ['otkrytki/s-yubileem-55', 'Открытки с юбилеем 55 лет', 'открытка картинка с юбилеем 55 лет', 'yubiley'], ['otkrytki/s-yubileem-60', 'Открытки с юбилеем 60 лет', 'открытка картинка с юбилеем 60 лет', 'yubiley'], ['otkrytki/s-yubileem-70', 'Открытки с юбилеем 70 лет', 'открытка картинка с юбилеем 70 лет', 'yubiley'], ['otkrytki/s-novym-godom', 'Открытки с Новым годом', 'открытка картинка с Новым годом', 'prazdniki'], ['otkrytki/s-8-marta', 'Открытки с 8 Марта', 'открытка картинка с 8 Марта', 'zhenshchine'], ['otkrytki/s-23-fevralya', 'Открытки с 23 Февраля', 'открытка картинка с 23 Февраля', 'muzhchine'], ['otkrytki/s-14-fevralya', 'Открытки с Днём святого Валентина', 'открытка картинка с Днём святого Валентина', 'devushke'],
    ['zhenshchine', 'Женщине', 'женщина'], ['muzhchine', 'Мужчине', 'мужчина'], ['mame', 'Маме', 'мама мать'],
    ['podruge', 'Подруге', 'подруга'], ['devushke', 'Девушке', 'девушка любимой'], ['sestre', 'Сестре', 'сестра'],
    ['kollege', 'Коллеге', 'коллега работа'], ['docheri', 'Дочери', 'дочь дочка'], ['synu', 'Сыну', 'сын'],
    ['bratu', 'Брату', 'брат'], ['muzhu', 'Мужу', 'муж любимому'], ['babushke', 'Бабушке', 'бабушка'],
    ['drugu', 'Другу', 'друг'], ['parnyu', 'Парню', 'парень любимому'], ['pape', 'Папе', 'папа отец'], ['zhene', 'Жене', 'жена любимой'],
    ['tete', 'Тёте', 'тётя тетя'], ['plemyanniku', 'Племяннику', 'племянник племянница'],
    ['yubiley', 'Юбилей', 'юбилей юбилеем лет летие', 'yubiley'], ['rebenku', 'Ребёнку', 'ребёнок ребенок девочке мальчику детям лет', 'rebenku'],
    ['vnuku', 'Внуку и внучке', 'внук внучка внуку внучке', 'vnuku'], ['svekrovi', 'Свекрови', 'свекровь', 'svekrovi'],
    ['zyatyu', 'Зятю', 'зять', 'zyatyu'], ['rukovoditelyu', 'Руководителю', 'руководитель начальник шеф директор', 'rukovoditelyu'],
    ['uchitelyu', 'Учителю', 'учитель учительница педагог', 'uchitelyu'],
    ['svadba', 'Свадьба', 'свадьба свадьбой молодожёнам молодоженам бракосочетание', 'svadba'], ['godovshchina', 'Годовщина свадьбы', 'годовщина свадьбы годовщиной жене мужу родителям', 'godovshchina'],
    ['rozhdenie', 'Рождение ребёнка', 'рождение ребёнка ребенка малыша новорождённым роды дочки сына', 'rozhdenie'], ['vypusknoy', 'Выпускной', 'выпускной выпускник окончание школы диплом', 'vypusknoy'],
    ['pensiya', 'Выход на пенсию', 'пенсия пенсией на пенсию проводы коллеге', 'pensiya'],
    ['stihi', 'Стихи', 'стихи стих стишок четверостишие в стихах', 'stihi'], ['tosty', 'Тосты', 'тост тосты застолье за столом бокал', 'tosty'],
    ['podpisi', 'Подписи к подарку', 'подпись подарок бирка надпись на подарке что написать', 'podpisi'],
    ['po-imeni', 'По имени', 'имя имени именное с именем вписать имя', 'imena'],
    ['po-imeni/anna', 'Анне', 'анна аня анечка анюта нюра', 'imena'], ['po-imeni/elena', 'Елене', 'елена лена леночка алёна', 'imena'], ['po-imeni/olga', 'Ольге', 'ольга оля оленька', 'imena'], ['po-imeni/natalya', 'Наталье', 'наталья наташа ната', 'imena'], ['po-imeni/tatyana', 'Татьяне', 'татьяна таня танечка', 'imena'], ['po-imeni/irina', 'Ирине', 'ирина ира иришка', 'imena'], ['po-imeni/svetlana', 'Светлане', 'светлана света светик', 'imena'], ['po-imeni/ekaterina', 'Екатерине', 'екатерина катя катюша', 'imena'], ['po-imeni/mariya', 'Марии', 'мария маша машенька маруся', 'imena'], ['po-imeni/yuliya', 'Юлии', 'юлия юля юленька', 'imena'], ['po-imeni/anastasiya', 'Анастасии', 'анастасия настя настенька ася', 'imena'], ['po-imeni/marina', 'Марине', 'марина мариша', 'imena'], ['po-imeni/aleksandr', 'Александру', 'александр саша шура саня сашенька', 'imena'], ['po-imeni/sergey', 'Сергею', 'сергей серёжа сережа серый', 'imena'], ['po-imeni/dmitriy', 'Дмитрию', 'дмитрий дима димка митя', 'imena'], ['po-imeni/andrey', 'Андрею', 'андрей андрюша', 'imena'], ['po-imeni/aleksey', 'Алексею', 'алексей лёша леша алёша', 'imena'], ['po-imeni/mihail', 'Михаилу', 'михаил миша мишка', 'imena'], ['po-imeni/vladimir', 'Владимиру', 'владимир вова володя', 'imena'], ['po-imeni/ivan', 'Ивану', 'иван ваня ванечка', 'imena'], ['po-imeni/evgeniy', 'Евгению', 'евгений женя женечка', 'imena'], ['po-imeni/nikolay', 'Николаю', 'николай коля', 'imena'], ['po-imeni/maksim', 'Максиму', 'максим макс', 'imena'], ['po-imeni/artyom', 'Артёму', 'артём тёма тема', 'imena'], ['po-imeni/viktoriya', 'Виктории', 'виктория вика', 'imena'], ['po-imeni/darya', 'Дарье', 'дарья даша', 'imena'], ['po-imeni/polina', 'Полине', 'полина', 'imena'], ['po-imeni/kseniya', 'Ксении', 'ксения ксюша', 'imena'], ['po-imeni/alina', 'Алине', 'алина аля', 'imena'], ['po-imeni/elizaveta', 'Елизавете', 'елизавета лиза', 'imena'], ['po-imeni/valentina', 'Валентине', 'валентина валя', 'imena'], ['po-imeni/lyudmila', 'Людмиле', 'людмила люда мила', 'imena'], ['po-imeni/galina', 'Галине', 'галина галя', 'imena'], ['po-imeni/lyubov', 'Любови', 'любовь люба', 'imena'], ['po-imeni/nadezhda', 'Надежде', 'надежда надя', 'imena'], ['po-imeni/vera', 'Вере', 'вера', 'imena'], ['po-imeni/oksana', 'Оксане', 'оксана', 'imena'], ['po-imeni/kristina', 'Кристине', 'кристина кристи', 'imena'], ['po-imeni/sofiya', 'Софии', 'софия соня', 'imena'], ['po-imeni/denis', 'Денису', 'денис дэн', 'imena'], ['po-imeni/igor', 'Игорю', 'игорь', 'imena'], ['po-imeni/roman', 'Роману', 'роман рома', 'imena'], ['po-imeni/konstantin', 'Константину', 'константин костя', 'imena'], ['po-imeni/pavel', 'Павлу', 'павел паша', 'imena'], ['po-imeni/anton', 'Антону', 'антон тоша', 'imena'], ['po-imeni/oleg', 'Олегу', 'олег', 'imena'], ['po-imeni/nikita', 'Никите', 'никита никитос', 'imena'], ['po-imeni/kirill', 'Кириллу', 'кирилл киря', 'imena'], ['po-imeni/ilya', 'Илье', 'илья', 'imena'], ['po-imeni/egor', 'Егору', 'егор егорка', 'imena'], ['po-imeni/daniil', 'Даниилу', 'даниил даня данила', 'imena'], ['po-imeni/viktor', 'Виктору', 'виктор витя', 'imena'], ['po-imeni/yuriy', 'Юрию', 'юрий юра', 'imena'], ['po-imeni/vyacheslav', 'Вячеславу', 'вячеслав слава', 'imena'], ['po-imeni/angelina', 'Ангелине', 'ангелина геля лина', 'imena'], ['po-imeni/varvara', 'Варваре', 'варвара варя', 'imena'], ['po-imeni/veronika', 'Веронике', 'вероника ника', 'imena'], ['po-imeni/diana', 'Диане', 'диана', 'imena'], ['po-imeni/evgeniya', 'Евгении', 'евгения женя женечка', 'imena'], ['po-imeni/zhanna', 'Жанне', 'жанна', 'imena'], ['po-imeni/zoya', 'Зое', 'зоя зоенька', 'imena'], ['po-imeni/inna', 'Инне', 'инна', 'imena'], ['po-imeni/karina', 'Карине', 'карина каринка', 'imena'], ['po-imeni/larisa', 'Ларисе', 'лариса', 'imena'], ['po-imeni/lidiya', 'Лидии', 'лидия лида', 'imena'], ['po-imeni/mayya', 'Майе', 'майя', 'imena'], ['po-imeni/margarita', 'Маргарите', 'маргарита рита', 'imena'], ['po-imeni/milana', 'Милане', 'милана мила', 'imena'], ['po-imeni/nina', 'Нине', 'нина', 'imena'], ['po-imeni/raisa', 'Раисе', 'раиса рая', 'imena'], ['po-imeni/regina', 'Регине', 'регина', 'imena'], ['po-imeni/tamara', 'Тамаре', 'тамара тома', 'imena'], ['po-imeni/ulyana', 'Ульяне', 'ульяна уля', 'imena'], ['po-imeni/yana', 'Яне', 'яна', 'imena'], ['po-imeni/alena', 'Алёне', 'алёна алёнка', 'imena'], ['po-imeni/alisa', 'Алисе', 'алиса', 'imena'], ['po-imeni/vasilisa', 'Василисе', 'василиса вася', 'imena'], ['po-imeni/eseniya', 'Есении', 'есения', 'imena'], ['po-imeni/zlata', 'Злате', 'злата', 'imena'], ['po-imeni/kira', 'Кире', 'кира', 'imena'], ['po-imeni/liliya', 'Лилии', 'лилия лиля', 'imena'], ['po-imeni/snezhana', 'Снежане', 'снежана', 'imena'], ['po-imeni/elvira', 'Эльвире', 'эльвира', 'imena'], ['po-imeni/antonina', 'Антонине', 'антонина тоня', 'imena'], ['po-imeni/valeriya', 'Валерии', 'валерия лера', 'imena'], ['po-imeni/aleksandra', 'Александре', 'александра саша шура сашенька', 'imena'], ['po-imeni/arina', 'Арине', 'арина ариша', 'imena'], ['po-imeni/taisiya', 'Таисии', 'таисия тая', 'imena'], ['po-imeni/rimma', 'Римме', 'римма', 'imena'], ['po-imeni/olesya', 'Олесе', 'олеся леся', 'imena'], ['po-imeni/stefaniya', 'Стефании', 'стефания', 'imena'], ['po-imeni/elina', 'Элине', 'элина эля', 'imena'], ['po-imeni/nelli', 'Нелли', 'нелли', 'imena'], ['po-imeni/arkadiy', 'Аркадию', 'аркадий', 'imena'], ['po-imeni/anatoliy', 'Анатолию', 'анатолий толя', 'imena'], ['po-imeni/boris', 'Борису', 'борис боря', 'imena'], ['po-imeni/vadim', 'Вадиму', 'вадим вадик', 'imena'], ['po-imeni/valeriy', 'Валерию', 'валерий валера', 'imena'], ['po-imeni/vasiliy', 'Василию', 'василий вася', 'imena'], ['po-imeni/vitaliy', 'Виталию', 'виталий виталик', 'imena'], ['po-imeni/vladislav', 'Владиславу', 'владислав влад слава', 'imena'], ['po-imeni/vsevolod', 'Всеволоду', 'всеволод сева', 'imena'], ['po-imeni/gennadiy', 'Геннадию', 'геннадий гена', 'imena'], ['po-imeni/georgiy', 'Георгию', 'георгий жора гоша', 'imena'], ['po-imeni/gleb', 'Глебу', 'глеб', 'imena'], ['po-imeni/grigoriy', 'Григорию', 'григорий гриша', 'imena'], ['po-imeni/david', 'Давиду', 'давид', 'imena'], ['po-imeni/leonid', 'Леониду', 'леонид лёня', 'imena'], ['po-imeni/lev', 'Льву', 'лев лёва', 'imena'], ['po-imeni/mark', 'Марку', 'марк', 'imena'], ['po-imeni/matvey', 'Матвею', 'матвей', 'imena'], ['po-imeni/miron', 'Мирону', 'мирон', 'imena'], ['po-imeni/petr', 'Петру', 'пётр петя', 'imena'], ['po-imeni/ruslan', 'Руслану', 'руслан', 'imena'], ['po-imeni/rostislav', 'Ростиславу', 'ростислав слава', 'imena'], ['po-imeni/semen', 'Семёну', 'семён сёма', 'imena'], ['po-imeni/stepan', 'Степану', 'степан стёпа', 'imena'], ['po-imeni/stanislav', 'Станиславу', 'станислав стас', 'imena'], ['po-imeni/timofey', 'Тимофею', 'тимофей тима', 'imena'], ['po-imeni/timur', 'Тимуру', 'тимур', 'imena'], ['po-imeni/fedor', 'Фёдору', 'фёдор федя', 'imena'], ['po-imeni/filipp', 'Филиппу', 'филипп филя', 'imena'], ['po-imeni/eduard', 'Эдуарду', 'эдуард эдик', 'imena'], ['po-imeni/yaroslav', 'Ярославу', 'ярослав ярик слава', 'imena'], ['po-imeni/arseniy', 'Арсению', 'арсений сеня', 'imena'], ['po-imeni/bogdan', 'Богдану', 'богдан даня', 'imena'], ['po-imeni/valentin', 'Валентину', 'валентин валя', 'imena'], ['po-imeni/zahar', 'Захару', 'захар захарка', 'imena'], ['po-imeni/saveliy', 'Савелию', 'савелий савва', 'imena'], ['po-imeni/platon', 'Платону', 'платон', 'imena'], ['po-imeni/rustam', 'Рустаму', 'рустам', 'imena'], ['po-imeni/agata', 'Агате', 'агата', 'imena'], ['po-imeni/adelina', 'Аделине', 'аделина', 'imena'], ['po-imeni/alla', 'Алле', 'алла', 'imena'], ['po-imeni/albina', 'Альбине', 'альбина аля', 'imena'], ['po-imeni/ameliya', 'Амелии', 'амелия', 'imena'], ['po-imeni/anzhelika', 'Анжелике', 'анжелика лика', 'imena'], ['po-imeni/anzhela', 'Анжеле', 'анжела', 'imena'], ['po-imeni/ariana', 'Ариане', 'ариана', 'imena'], ['po-imeni/bella', 'Белле', 'белла', 'imena'], ['po-imeni/dana', 'Дане', 'дана', 'imena'], ['po-imeni/darina', 'Дарине', 'дарина', 'imena'], ['po-imeni/eva', 'Еве', 'ева', 'imena'], ['po-imeni/evdokiya', 'Евдокии', 'евдокия дуся', 'imena'], ['po-imeni/zarina', 'Зарине', 'зарина', 'imena'], ['po-imeni/zinaida', 'Зинаиде', 'зинаида зина', 'imena'], ['po-imeni/izabella', 'Изабелле', 'изабелла белла', 'imena'], ['po-imeni/ilona', 'Илоне', 'илона', 'imena'], ['po-imeni/inga', 'Инге', 'инга', 'imena'], ['po-imeni/kamilla', 'Камилле', 'камилла', 'imena'], ['po-imeni/klavdiya', 'Клавдии', 'клавдия клава', 'imena'], ['po-imeni/lada', 'Ладе', 'лада', 'imena'], ['po-imeni/leyla', 'Лейле', 'лейла', 'imena'], ['po-imeni/liana', 'Лиане', 'лиана', 'imena'], ['po-imeni/madina', 'Мадине', 'мадина', 'imena'], ['po-imeni/mila', 'Миле', 'мила', 'imena'], ['po-imeni/miroslava', 'Мирославе', 'мирослава мира', 'imena'], ['po-imeni/nonna', 'Нонне', 'нонна', 'imena'], ['po-imeni/renata', 'Ренате', 'рената', 'imena'], ['po-imeni/sabina', 'Сабине', 'сабина', 'imena'], ['po-imeni/serafima', 'Серафиме', 'серафима сима', 'imena'], ['po-imeni/faina', 'Фаине', 'фаина фая', 'imena'], ['po-imeni/evelina', 'Эвелине', 'эвелина', 'imena'], ['po-imeni/emiliya', 'Эмилии', 'эмилия', 'imena'], ['po-imeni/elmira', 'Эльмире', 'эльмира', 'imena'], ['po-imeni/yuliana', 'Юлиане', 'юлиана юля', 'imena'], ['po-imeni/yaroslava', 'Ярославе', 'ярослава', 'imena'], ['po-imeni/aglaya', 'Аглае', 'аглая', 'imena'], ['po-imeni/avrora', 'Авроре', 'аврора', 'imena'], ['po-imeni/agniya', 'Агнии', 'агния', 'imena'], ['po-imeni/alevtina', 'Алевтине', 'алевтина аля', 'imena'], ['po-imeni/anfisa', 'Анфисе', 'анфиса', 'imena'], ['po-imeni/asya', 'Асе', 'ася', 'imena'], ['po-imeni/vladislava', 'Владиславе', 'владислава влада', 'imena'], ['po-imeni/violetta', 'Виолетте', 'виолетта', 'imena'], ['po-imeni/vlada', 'Владе', 'влада', 'imena'], ['po-imeni/glafira', 'Глафире', 'глафира глаша', 'imena'], ['po-imeni/dominika', 'Доминике', 'доминика', 'imena'], ['po-imeni/dina', 'Дине', 'дина', 'imena'], ['po-imeni/zulfiya', 'Зульфии', 'зульфия', 'imena'], ['po-imeni/inessa', 'Инессе', 'инесса', 'imena'], ['po-imeni/klara', 'Кларе', 'клара', 'imena'], ['po-imeni/liliana', 'Лилиане', 'лилиана', 'imena'], ['po-imeni/maryana', 'Марьяне', 'марьяна', 'imena'], ['po-imeni/mirra', 'Мирре', 'мирра', 'imena'], ['po-imeni/nika', 'Нике', 'ника', 'imena'], ['po-imeni/pelageya', 'Пелагее', 'пелагея', 'imena'], ['po-imeni/roza', 'Розе', 'роза', 'imena'], ['po-imeni/ruslana', 'Руслане', 'руслана', 'imena'], ['po-imeni/sofya', 'Софье', 'софья соня', 'imena'], ['po-imeni/stella', 'Стелле', 'стелла', 'imena'], ['po-imeni/ustinya', 'Устинье', 'устинья', 'imena'], ['po-imeni/elza', 'Эльзе', 'эльза', 'imena'], ['po-imeni/lana', 'Лане', 'лана', 'imena'], ['po-imeni/gulnara', 'Гульнаре', 'гульнара', 'imena'], ['po-imeni/aliya', 'Алии', 'алия', 'imena'], ['po-imeni/emma', 'Эмме', 'эмма', 'imena'], ['po-imeni/marta', 'Марте', 'марта', 'imena'], ['po-imeni/eleonora', 'Элеоноре', 'элеонора', 'imena'], ['po-imeni/milena', 'Милене', 'милена', 'imena'], ['po-imeni/lina', 'Лине', 'лина', 'imena'], ['po-imeni/adam', 'Адаму', 'адам', 'imena'], ['po-imeni/aydar', 'Айдару', 'айдар', 'imena'], ['po-imeni/albert', 'Альберту', 'альберт алик', 'imena'], ['po-imeni/alan', 'Алану', 'алан', 'imena'], ['po-imeni/amir', 'Амиру', 'амир', 'imena'], ['po-imeni/arsen', 'Арсену', 'арсен', 'imena'], ['po-imeni/artur', 'Артуру', 'артур', 'imena'], ['po-imeni/afanasiy', 'Афанасию', 'афанасий афоня', 'imena'], ['po-imeni/veniamin', 'Вениамину', 'вениамин веня', 'imena'], ['po-imeni/gavriil', 'Гавриилу', 'гавриил', 'imena'], ['po-imeni/german', 'Герману', 'герман гера', 'imena'], ['po-imeni/gordey', 'Гордею', 'гордей', 'imena'], ['po-imeni/danila', 'Даниле', 'данила', 'imena'], ['po-imeni/demid', 'Демиду', 'демид', 'imena'], ['po-imeni/demyan', 'Демьяну', 'демьян', 'imena'], ['po-imeni/damir', 'Дамиру', 'дамир', 'imena'], ['po-imeni/efim', 'Ефиму', 'ефим фима', 'imena'], ['po-imeni/elisey', 'Елисею', 'елисей', 'imena'], ['po-imeni/emelyan', 'Емельяну', 'емельян емеля', 'imena'], ['po-imeni/iosif', 'Иосифу', 'иосиф', 'imena'], ['po-imeni/kamil', 'Камилю', 'камиль', 'imena'], ['po-imeni/klim', 'Климу', 'клим', 'imena'], ['po-imeni/kuzma', 'Кузьме', 'кузьма', 'imena'], ['po-imeni/luka', 'Луке', 'лука', 'imena'], ['po-imeni/makar', 'Макару', 'макар', 'imena'], ['po-imeni/marat', 'Марату', 'марат', 'imena'], ['po-imeni/martin', 'Мартину', 'мартин', 'imena'], ['po-imeni/miroslav', 'Мирославу', 'мирослав', 'imena'], ['po-imeni/nazar', 'Назару', 'назар', 'imena'], ['po-imeni/naum', 'Науму', 'наум', 'imena'], ['po-imeni/prohor', 'Прохору', 'прохор', 'imena'], ['po-imeni/rinat', 'Ринату', 'ринат', 'imena'], ['po-imeni/rodion', 'Родиону', 'родион родя', 'imena'], ['po-imeni/renat', 'Ренату', 'ренат', 'imena'], ['po-imeni/robert', 'Роберту', 'роберт', 'imena'], ['po-imeni/rudolf', 'Рудольфу', 'рудольф', 'imena'], ['po-imeni/svyatoslav', 'Святославу', 'святослав слава', 'imena'], ['po-imeni/serafim', 'Серафиму', 'серафим', 'imena'], ['po-imeni/taras', 'Тарасу', 'тарас', 'imena'], ['po-imeni/tihon', 'Тихону', 'тихон', 'imena'], ['po-imeni/trofim', 'Трофиму', 'трофим', 'imena'], ['po-imeni/ustin', 'Устину', 'устин', 'imena'], ['po-imeni/feliks', 'Феликсу', 'феликс', 'imena'], ['po-imeni/hariton', 'Харитону', 'харитон', 'imena'], ['po-imeni/eldar', 'Эльдару', 'эльдар', 'imena'], ['po-imeni/emil', 'Эмилю', 'эмиль', 'imena'], ['po-imeni/erik', 'Эрику', 'эрик', 'imena'], ['po-imeni/yakov', 'Якову', 'яков яша', 'imena'], ['po-imeni/yan', 'Яну', 'ян', 'imena'], ['po-imeni/ignat', 'Игнату', 'игнат', 'imena'], ['po-imeni/innokentiy', 'Иннокентию', 'иннокентий кеша', 'imena'], ['po-imeni/leon', 'Леону', 'леон', 'imena'], ['po-imeni/marsel', 'Марселю', 'марсель', 'imena'], ['po-imeni/mstislav', 'Мстиславу', 'мстислав', 'imena'], ['po-imeni/savva', 'Савве', 'савва', 'imena'], ['po-imeni/stefan', 'Стефану', 'стефан', 'imena'], ['po-imeni/foma', 'Фоме', 'фома', 'imena'], ['po-imeni/ilyas', 'Ильясу', 'ильяс', 'imena'], ['po-imeni/islam', 'Исламу', 'ислам', 'imena'], ['po-imeni/ahmed', 'Ахмеду', 'ахмед', 'imena'], ['po-imeni/magomed', 'Магомеду', 'магомед', 'imena'], ['po-imeni/shamil', 'Шамилю', 'шамиль', 'imena'], ['po-imeni/daniel', 'Даниэлю', 'даниэль', 'imena'], ['po-imeni/vladlen', 'Владлену', 'владлен', 'imena'], ['po-imeni/kliment', 'Клименту', 'климент клим', 'imena'], ['po-imeni/ratmir', 'Ратмиру', 'ратмир', 'imena'], ['po-imeni/rafael', 'Рафаэлю', 'рафаэль', 'imena'], ['po-imeni/oskar', 'Оскару', 'оскар', 'imena'], ['po-imeni/ostap', 'Остапу', 'остап', 'imena'], ['po-imeni/edgar', 'Эдгару', 'эдгар', 'imena'],
    ['professii', 'По профессиям', 'профессия профессии работа коллеге врачу медсестре стоматологу воспитателю тренеру бухгалтеру начальнице директору юристу программисту инженеру водителю повару парикмахеру мастеру маникюра продавцу военному психологу дизайнеру менеджеру полицейскому пожарному кассиру логопеду косметологу массажисту фармацевту ветеринару архитектору строителю электрику фотографу журналисту библиотекарю пилоту моряку администратору секретарю риелтору экономисту', 'professii'],
    ['professii/policeyskomu', 'Полицейскому', 'полицейскому police', 'professii'],
    ['professii/pozharnomu', 'Пожарному', 'пожарному pozharnyy', 'professii'],
    ['professii/kassiru', 'Кассиру', 'кассиру kassir', 'professii'],
    ['professii/logopedu', 'Логопеду', 'логопеду logoped', 'professii'],
    ['professii/kosmetologu', 'Косметологу', 'косметологу kosmetolog', 'professii'],
    ['professii/massazhistu', 'Массажисту', 'массажисту massazhist', 'professii'],
    ['professii/farmacevtu', 'Фармацевту', 'фармацевту farmacevt', 'professii'],
    ['professii/veterinaru', 'Ветеринару', 'ветеринару veterinar', 'professii'],
    ['professii/arhitektoru', 'Архитектору', 'архитектору arhitektor', 'professii'],
    ['professii/stroitelyu', 'Строителю', 'строителю stroitel', 'professii'],
    ['professii/elektriku', 'Электрику', 'электрику elektrik', 'professii'],
    ['professii/fotografu', 'Фотографу', 'фотографу fotograf', 'professii'],
    ['professii/zhurnalistu', 'Журналисту', 'журналисту zhurnalist', 'professii'],
    ['professii/bibliotekaryu', 'Библиотекарю', 'библиотекарю bibliotekar', 'professii'],
    ['professii/pilotu', 'Пилоту', 'пилоту pilot', 'professii'],
    ['professii/moryaku', 'Моряку', 'моряку moryak', 'professii'],
    ['professii/administratoru', 'Администратору', 'администратору administrator', 'professii'],
    ['professii/sekretaryu', 'Секретарю', 'секретарю sekretar', 'professii'],
    ['professii/rieltoru', 'Риелтору', 'риелтору rieltor', 'professii'],
    ['professii/ekonomistu', 'Экономисту', 'экономисту ekonomist', 'professii'],
    ['godovshchina/1-god', 'Ситцевая свадьба — 1 год', 'ситцевая свадьба 1 год годовщина свадьбы', 'godovshchina'],
    ['godovshchina/2-goda', 'Бумажная свадьба — 2 года', 'бумажная свадьба 2 года годовщина свадьбы', 'godovshchina'],
    ['godovshchina/3-goda', 'Кожаная свадьба — 3 года', 'кожаная свадьба 3 года годовщина свадьбы', 'godovshchina'],
    ['godovshchina/5-let', 'Деревянная свадьба — 5 лет', 'деревянная свадьба 5 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/7-let', 'Медная свадьба — 7 лет', 'медная свадьба 7 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/10-let', 'Оловянная свадьба — 10 лет', 'оловянная свадьба розовая 10 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/15-let', 'Хрустальная свадьба — 15 лет', 'хрустальная свадьба 15 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/20-let', 'Фарфоровая свадьба — 20 лет', 'фарфоровая свадьба 20 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/25-let', 'Серебряная свадьба — 25 лет', 'серебряная свадьба 25 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/30-let', 'Жемчужная свадьба — 30 лет', 'жемчужная свадьба 30 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/40-let', 'Рубиновая свадьба — 40 лет', 'рубиновая свадьба 40 лет годовщина свадьбы', 'godovshchina'],
    ['godovshchina/50-let', 'Золотая свадьба — 50 лет', 'золотая свадьба 50 лет годовщина свадьбы', 'godovshchina'],
    ['rozhdenie/syna', 'С рождением сына', 'рождение сына сыночка мальчика', 'rozhdenie'],
    ['rozhdenie/dochki', 'С рождением дочки', 'рождение дочки дочери девочки', 'rozhdenie'],
    ['rozhdenie/dvoyni', 'С рождением двойни', 'рождение двойни близнецов двойняшек', 'rozhdenie'],
    ['vypusknoy/detskiy-sad', 'Выпускной в детском саду', 'выпускной в детском саду садик', 'vypusknoy'],
    ['vypusknoy/4-klass', 'Выпускной 4 класс', 'выпускной 4 класс начальная школа', 'vypusknoy'],
    ['vypusknoy/9-klass', 'Выпускной 9 класс', 'выпускной 9 класс окончание огэ', 'vypusknoy'],
    ['vypusknoy/11-klass', 'Выпускной 11 класс', 'выпускной 11 класс последний звонок окончание школы', 'vypusknoy'],
    ['vypusknoy/vuz', 'Окончание вуза', 'выпускной вуз университет диплом институт колледж', 'vypusknoy'],
    ['tosty/na-yubiley', 'Тосты на юбилей', 'тосты на юбилей тост юбиляру', 'tosty'],
    ['tosty/na-svadbu', 'Тосты на свадьбу', 'тосты на свадьбу тост молодым свадебный', 'tosty'], ['professii/vrachu', 'Врачу', 'врачу vrach', 'professii'], ['professii/medsestre', 'Медсестре', 'медсестре medsestra', 'professii'], ['professii/stomatologu', 'Стоматологу', 'стоматологу stomatolog', 'professii'], ['professii/vospitatelyu', 'Воспитателю', 'воспитателю vospitatel', 'professii'], ['professii/treneru', 'Тренеру', 'тренеру trener', 'professii'], ['professii/buhgalteru', 'Бухгалтеру', 'бухгалтеру buh', 'professii'], ['professii/nachalnice', 'Начальнице', 'начальнице nachalnica', 'professii'], ['professii/direktoru', 'Директору', 'директору direktor', 'professii'], ['professii/yuristu', 'Юристу', 'юристу yurist', 'professii'], ['professii/programmistu', 'Программисту', 'программисту programmist', 'professii'], ['professii/inzheneru', 'Инженеру', 'инженеру inzhener', 'professii'], ['professii/voditelyu', 'Водителю', 'водителю voditel', 'professii'], ['professii/povaru', 'Повару', 'повару povar', 'professii'], ['professii/parikmaheru', 'Парикмахеру', 'парикмахеру parikmaher', 'professii'], ['professii/masteru-manikyura', 'Мастеру маникюра', 'мастеру маникюра manikyur', 'professii'], ['professii/prodavcu', 'Продавцу', 'продавцу prodavec', 'professii'], ['professii/voennomu', 'Военному', 'военному voennyy', 'professii'], ['professii/psihologu', 'Психологу', 'психологу psiholog', 'professii'], ['professii/dizayneru', 'Дизайнеру', 'дизайнеру dizayner', 'professii'], ['professii/menedzheru', 'Менеджеру', 'менеджеру menedzher', 'professii'], ['yubiley/18', 'Юбилей 18 лет', '18 лет 18-летие 18 летием юбилей', 'yubiley'], ['yubiley/20', 'Юбилей 20 лет', '20 лет 20-летие 20 летием юбилей', 'yubiley'], ['yubiley/25', 'Юбилей 25 лет', '25 лет 25-летие 25 летием юбилей', 'yubiley'], ['yubiley/30', 'Юбилей 30 лет', '30 лет 30-летие 30 летием юбилей', 'yubiley'], ['yubiley/35', 'Юбилей 35 лет', '35 лет 35-летие 35 летием юбилей', 'yubiley'], ['yubiley/40', 'Юбилей 40 лет', '40 лет 40-летие 40 летием юбилей', 'yubiley'], ['yubiley/45', 'Юбилей 45 лет', '45 лет 45-летие 45 летием юбилей', 'yubiley'], ['yubiley/50', 'Юбилей 50 лет', '50 лет 50-летие 50 летием юбилей', 'yubiley'], ['yubiley/55', 'Юбилей 55 лет', '55 лет 55-летие 55 летием юбилей', 'yubiley'], ['yubiley/60', 'Юбилей 60 лет', '60 лет 60-летие 60 летием юбилей', 'yubiley'], ['yubiley/65', 'Юбилей 65 лет', '65 лет 65-летие 65 летием юбилей', 'yubiley'], ['yubiley/70', 'Юбилей 70 лет', '70 лет 70-летие 70 летием юбилей', 'yubiley'], ['yubiley/75', 'Юбилей 75 лет', '75 лет 75-летие 75 летием юбилей', 'yubiley'], ['yubiley/80', 'Юбилей 80 лет', '80 лет 80-летие 80 летием юбилей', 'yubiley'], ['prazdniki/novyy-god', 'Новый год', 'новый год праздник', 'prazdniki'], ['prazdniki/rozhdestvo', 'Рождество', 'рождество праздник', 'prazdniki'], ['prazdniki/staryy-novyy-god', 'Старый Новый год', 'старый новый год праздник', 'prazdniki'], ['prazdniki/23-fevralya', '23 Февраля', '23 февраля праздник', 'prazdniki'], ['prazdniki/8-marta', '8 Марта', '8 марта праздник', 'prazdniki'], ['prazdniki/14-fevralya', '14 Февраля', '14 февраля праздник', 'prazdniki'], ['prazdniki/den-materi', 'День матери', 'день матери праздник', 'prazdniki'], ['prazdniki/den-uchitelya', 'День учителя', 'день учителя праздник', 'prazdniki'], ['prazdniki/tatyanin-den', 'Татьянин день', 'татьянин день праздник', 'prazdniki'], ['prazdniki/den-nauki', 'День науки', 'день науки праздник', 'prazdniki'], ['prazdniki/maslenitsa', 'Масленица', 'масленица праздник', 'prazdniki'], ['prazdniki/den-teatra', 'День театра', 'день театра праздник', 'prazdniki'], ['prazdniki/1-aprelya', '1 апреля', '1 апреля праздник', 'prazdniki'], ['prazdniki/den-kosmonavtiki', 'День космонавтики', 'день космонавтики праздник', 'prazdniki'], ['prazdniki/pasha', 'Пасха', 'пасха праздник', 'prazdniki'], ['prazdniki/1-maya', '1 Мая', '1 мая праздник', 'prazdniki'], ['prazdniki/den-pobedy', 'День Победы', 'день победы праздник', 'prazdniki'], ['prazdniki/den-zashchity-detey', 'День защиты детей', 'день защиты детей праздник', 'prazdniki'], ['prazdniki/den-rossii', 'День России', 'день россии праздник', 'prazdniki'], ['prazdniki/den-medika', 'День медика', 'день медика праздник', 'prazdniki'], ['prazdniki/den-semi', 'День семьи', 'день семьи праздник', 'prazdniki'], ['prazdniki/den-vdv', 'День ВДВ', 'день вдв праздник', 'prazdniki'], ['prazdniki/den-stroitelya', 'День строителя', 'день строителя праздник', 'prazdniki'], ['prazdniki/den-flaga', 'День флага', 'день флага праздник', 'prazdniki'], ['prazdniki/1-sentyabrya', '1 сентября', '1 сентября праздник', 'prazdniki'], ['prazdniki/den-programmista', 'День программиста', 'день программиста праздник', 'prazdniki'], ['prazdniki/den-vospitatelya', 'День воспитателя', 'день воспитателя праздник', 'prazdniki'], ['prazdniki/den-pozhilyh-lyudey', 'День пожилых людей', 'день пожилых людей праздник', 'prazdniki'], ['prazdniki/den-otca', 'День отца', 'день отца праздник', 'prazdniki'], ['prazdniki/den-narodnogo-edinstva', 'День народного единства', 'день народного единства праздник', 'prazdniki'], ['prazdniki/den-policii', 'День полиции', 'день полиции праздник', 'prazdniki'], ['prazdniki/den-yurista', 'День юриста', 'день юриста праздник', 'prazdniki'], ['prazdniki/den-informatiki', 'День информатики', 'день информатики праздник', 'prazdniki'], ['prazdniki/den-dobrovolca', 'День добровольца', 'день добровольца праздник', 'prazdniki'], ['prazdniki/den-geroev-otechestva', 'День Героев Отечества', 'день героев отечества праздник', 'prazdniki'], ['prazdniki/den-konstitucii', 'День Конституции', 'день конституции праздник', 'prazdniki'], ['prazdniki/den-energetika', 'День энергетика', 'день энергетика праздник', 'prazdniki'], ['prazdniki/den-spasatelya', 'День спасателя', 'день спасателя праздник', 'prazdniki'], ['otkrytka-s-foto', 'Открытка с фото', 'открытка фото фотография своё фото', 'cake'],
    ['korotkie', 'Короткие', 'коротко', 'prazdniki'], ['sms', 'СМС', 'смс sms сообщение', 'envelope'],
    ['v-proze', 'В прозе', 'проза', 'envelope'], ['dlinnye', 'Длинные', 'длинное от души письмо', 'envelope'],
    ['trogatelnye', 'Трогательные', 'до слёз слез', 'envelope'], ['smeshnye', 'Смешные', 'прикольные юмор', 'gift'],
    ['na-vy', 'На «вы»', 'официальные на вы', 'kollege'], ['s-proshedshim', 'С прошедшим', 'прошедшим опоздал забыл', 'gift'],
    ['otkrytka', 'Открытка с именем', 'открытка имя конструктор', 'cake'],
    ['prazdniki', 'Праздники', 'праздник новый год 8 марта 23 февраля валентина день учителя день матери', 'prazdniki'],
    ['imeniny', 'Именины', 'именины день ангела', 'imena']
  ];
  // у главных праздников есть отдельные страницы
  // повод для открытки с фото — по странице или по метке праздника у поздравления
  const photoOcc = b => {
    const path = location.pathname, meta = boxOf(b).querySelector('.meta')?.textContent || '';
    if (/novogod|rozhdestvo|staryy-novyy/.test(path + cardBase) || /Новый год|Рождество/.test(meta)) return '&t=ny';
    if (/8-marta/.test(path) || /8 Марта/.test(meta)) return '&t=mar8';
    if (/23-fevralya/.test(path) || /23 Февраля/.test(meta)) return '&t=feb23';
    if (/\/(svadba|godovshchina)\//.test(path)) return '&t=svadba';
    if (/\/rozhdenie\//.test(path)) return '&t=rozhd';
    return '';
  };
  const HPAGE = { ny: 'novyy-god', xmas: 'rozhdestvo', oldny: 'staryy-novyy-god', feb23: '23-fevralya', mar8: '8-marta', val: '14-fevralya', mom: 'den-materi', teach: 'den-uchitelya', tatiana: 'tatyanin-den', science: 'den-nauki', maslenitsa: 'maslenitsa', theatre: 'den-teatra', smeh: '1-aprelya', cosmos: 'den-kosmonavtiki', easter: 'pasha', may1: '1-maya', pobeda: 'den-pobedy', kids: 'den-zashchity-detey', russia: 'den-rossii', medic: 'den-medika', fam: 'den-semi', vdv: 'den-vdv', builder: 'den-stroitelya', flag: 'den-flaga', knowledge: '1-sentyabrya', prog: 'den-programmista', vospit: 'den-vospitatelya', elders: 'den-pozhilyh-lyudey', father: 'den-otca', unity: 'den-narodnogo-edinstva', police: 'den-policii', jurist: 'den-yurista', inform: 'den-informatiki', volunteer: 'den-dobrovolca', heroes: 'den-geroev-otechestva', constitution: 'den-konstitucii', energy: 'den-energetika', rescue: 'den-spasatelya' };
  // Праздники с фиксированной датой (ДД.ММ)
  const HOLIDAYS = [
    ['01.01', 'Новый год', 'ny'], ['07.01', 'Рождество Христово', 'xmas'], ['14.01', 'Старый Новый год', 'oldny'], ['25.01', 'Татьянин день', 'tatiana'],
    ['08.02', 'День российской науки', 'science'], ['14.02', 'День святого Валентина', 'val'], ['23.02', 'День защитника Отечества', 'feb23'],
    ['08.03', 'Международный женский день', 'mar8'], ['27.03', 'День театра', 'theatre'], ['01.04', 'День смеха', 'smeh'], ['12.04', 'День космонавтики', 'cosmos'],
    ['01.05', 'Праздник весны и труда', 'may1'], ['09.05', 'День Победы', 'pobeda'], ['01.06', 'День защиты детей', 'kids'], ['12.06', 'День России', 'russia'],
    ['08.07', 'День семьи, любви и верности', 'fam'], ['02.08', 'День ВДВ', 'vdv'], ['22.08', 'День флага России', 'flag'], ['01.09', 'День знаний', 'knowledge'],
    ['13.09', 'День программиста', 'prog'], ['27.09', 'День воспитателя', 'vospit'], ['01.10', 'День пожилых людей', 'elders'], ['05.10', 'День учителя', 'teach'],
    ['04.11', 'День народного единства', 'unity'], ['10.11', 'День полиции', 'police'], ['03.12', 'День юриста', 'jurist'], ['04.12', 'День информатики', 'inform'],
    ['05.12', 'День добровольца', 'volunteer'], ['09.12', 'День Героев Отечества', 'heroes'], ['12.12', 'День Конституции', 'constitution'],
    ['22.12', 'День энергетика', 'energy'], ['27.12', 'День спасателя', 'rescue']
  ];
  // Именины: православные, основные даты по новому стилю
  const NAMES = [
    ['04.01', 'Анастасия, Ульяна'], ['06.01', 'Евгения'], ['09.01', 'Степан'], ['13.01', 'Мелания'], ['14.01', 'Василий'], ['15.01', 'Серафим'],
    ['18.01', 'Полина'], ['20.01', 'Иван'], ['21.01', 'Василиса'], ['25.01', 'Татьяна'], ['27.01', 'Нина'], ['30.01', 'Антон'],
    ['01.02', 'Макар'], ['02.02', 'Ефим'], ['04.02', 'Тимофей'], ['06.02', 'Ксения'], ['07.02', 'Григорий'], ['16.02', 'Анна, Семён'],
    ['21.02', 'Фёдор'], ['23.02', 'Валентина'], ['26.02', 'Светлана, Зоя'], ['05.03', 'Лев, Ярослав'], ['13.03', 'Кира, Марина'], ['14.03', 'Евдокия'],
    ['23.03', 'Галина'], ['30.03', 'Алексей'], ['01.04', 'Дарья'], ['05.04', 'Лидия'], ['08.04', 'Алла, Лариса'], ['22.04', 'Вадим'],
    ['29.04', 'Леонид'], ['06.05', 'Георгий, Юрий, Александра'], ['08.05', 'Марк'], ['14.05', 'Тамара'], ['15.05', 'Борис, Глеб'], ['18.05', 'Ирина'],
    ['21.05', 'Иван, Арсений'], ['22.05', 'Николай'], ['24.05', 'Кирилл, Мефодий'], ['31.05', 'Фаина'], ['03.06', 'Константин, Елена'], ['18.06', 'Игорь'],
    ['20.06', 'Валерия'], ['27.06', 'Елисей'], ['29.06', 'Тихон'], ['07.07', 'Иван'], ['10.07', 'Яна (Иоанна)'], ['12.07', 'Пётр, Павел'],
    ['24.07', 'Ольга'], ['25.07', 'Вероника'], ['28.07', 'Владимир'], ['30.07', 'Юлия, Марина'], ['02.08', 'Илья'], ['04.08', 'Мария'],
    ['06.08', 'Борис, Глеб, Кристина'], ['07.08', 'Анна'], ['11.08', 'Серафима'], ['26.08', 'Максим'], ['08.09', 'Наталья'], ['18.09', 'Елизавета, Захар, Раиса'],
    ['28.09', 'Никита'], ['29.09', 'Людмила'], ['30.09', 'Вера, Надежда, Любовь, Софья'], ['03.10', 'Олег'], ['08.10', 'Сергей'], ['11.10', 'Вячеслав'],
    ['16.10', 'Денис'], ['19.10', 'Фома'], ['27.10', 'Назар'], ['31.10', 'Лука'], ['02.11', 'Артём'], ['05.11', 'Яков'],
    ['08.11', 'Дмитрий'], ['14.11', 'Кузьма, Демьян'], ['21.11', 'Михаил'], ['27.11', 'Филипп'], ['29.11', 'Матвей'], ['01.12', 'Роман, Платон'],
    ['06.12', 'Александр'], ['07.12', 'Екатерина'], ['09.12', 'Георгий, Юрий'], ['13.12', 'Андрей'], ['17.12', 'Варвара'], ['18.12', 'Савва'],
    ['19.12', 'Николай'], ['22.12', 'Анна'], ['23.12', 'Ангелина'], ['26.12', 'Евгений'], ['30.12', 'Даниил']
  ];

  /* ---------- Календарь праздников и именин ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const MON_N = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const pad = n => String(n).padStart(2, '0');
  const ddmm = d => pad(d.getDate()) + '.' + pad(d.getMonth() + 1);
  const now = new Date(), today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // православная Пасха: юлианская дата + 13 дней
  const easter = y => { const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7, x = d + e + 114; return new Date(y, Math.floor(x / 31) - 1, x % 31 + 1 + 13); };
  const nthSun = (y, m, n) => { const w = new Date(y, m, 1).getDay(); return new Date(y, m, (7 - w) % 7 + 1 + 7 * (n - 1)); };
  const lastSun = (y, m) => { const last = new Date(y, m + 1, 0); return new Date(y, m, last.getDate() - last.getDay()); };
  const MOVABLE = y => { const e = easter(y); return [
    [new Date(y, e.getMonth(), e.getDate() - 55), 'Масленица', 'maslenitsa'], [e, 'Пасха', 'easter'],
    [nthSun(y, 5, 3), 'День медицинского работника', 'medic'], [nthSun(y, 7, 2), 'День строителя', 'builder'],
    [nthSun(y, 9, 3), 'День отца', 'father'], [lastSun(y, 10), 'День матери', 'mom']]; };
  const events = (list, y, mov) => list.map(([k, name, id]) => [new Date(y, +k.slice(3) - 1, +k.slice(0, 2)), name, id]).concat(mov ? mov(y) : []);
  const ahead = (list, mov, days) => {
    const y = today0.getFullYear(), end = new Date(today0.getTime() + days * 864e5);
    return events(list, y, mov).concat(events(list, y + 1, mov)).filter(e => e[0] >= today0 && e[0] < end).sort((a, b) => a[0] - b[0]);
  };
  const dayWord = n => n % 10 === 1 && n % 100 !== 11 ? 'день' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'дня' : 'дней';
  const when = d => { const n = Math.round((d - today0) / 864e5); return n === 0 ? 'сегодня' : n === 1 ? 'завтра' : `${d.getDate()} ${MON[d.getMonth()]} · через ${n} ${dayWord(n)}`; };
  const isToday = d => d - today0 === 0;

  const cal = $('#cal');
  if (cal) cal.innerHTML = ahead(HOLIDAYS, MOVABLE, 366).slice(0, Number(cal.dataset.n || 6)).map(([d, name, id]) =>
    `<li class="${isToday(d) ? 'today' : ''}"><time>${ddmm(d)}</time><span><a href="${HPAGE[id] ? '/prazdniki/' + HPAGE[id] + '/' : '/prazdniki/?f=' + id}">${esc(name)}</a><small>${when(d)}</small></span></li>`).join('');

  // на странице «Праздники» — календарь на 12 месяцев вперёд; каждый праздник — фильтр поздравлений
  const yc = $('#year-cal');
  if (yc) {
    const by = {};
    ahead(HOLIDAYS, MOVABLE, 365).forEach(e => { const k = e[0].getFullYear() * 12 + e[0].getMonth(); (by[k] = by[k] || []).push(e); });
    yc.innerHTML = Object.keys(by).sort((a, b) => a - b).map(k => `<div class="yc-m"><h3>${MON_N[k % 12]}</h3><ul>${by[k].map(([d, name, id]) =>
      `<li><button type="button" data-f="${id}" aria-pressed="false" class="${isToday(d) ? 'today' : ''}"><time>${ddmm(d)}</time><span>${esc(name)}</span></button></li>`).join('')}</ul></div>`).join('');
  }

  // именины: на странице «Именины» имя — кнопка, на остальных — ссылка с именем
  const nmList = $('#names');
  if (nmList) {
    const here = !!$('#ndform');
    nmList.innerHTML = ahead(NAMES, null, 366).slice(0, Number(nmList.dataset.n || 4)).map(([d, name]) =>
      `<li class="${isToday(d) ? 'today' : ''}"><time>${ddmm(d)}</time><span class="names">${name.split(', ').map(n => here
        ? `<button type="button" class="nd" data-nd="${esc(n)}">${esc(n)}</button>`
        : `<a href="/imeniny/?n=${encodeURIComponent(n)}">${esc(n)}</a>`).join(', ')}<small>${when(d)}</small></span></li>`).join('');
  }

  /* ---------- Уведомление ---------- */
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.append(toast);
  let tt;
  const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2000); };

  /* ---------- «Не забыть поздравить»: файл .ics с ежегодным событием и напоминанием накануне ---------- */
  const rf = $('#remind');
  if (rf) rf.addEventListener('submit', e => {
    e.preventDefault();
    const who = rf.who.value.trim(), d = rf.date.value;           // d = ГГГГ-ММ-ДД
    if (!who || !d) return;
    const [, m, dd] = d.split('-'), now = new Date(), y = now.getFullYear();
    let start = new Date(y, m - 1, dd); if (start < new Date(y, now.getMonth(), now.getDate())) start = new Date(y + 1, m - 1, dd);
    const f = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0');
    const end = new Date(start); end.setDate(end.getDate() + 1);
    const t = s => s.replace(/[\\,;]/g, c => '\\' + c);
    const url = location.origin.startsWith('http') ? location.origin + '/' : '';
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Svoimi slovami//RU', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '-' + Math.random().toString(36).slice(2) + '@svoimi-slovami',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + f(start), 'DTEND;VALUE=DATE:' + f(end),
      'RRULE:FREQ=YEARLY' + (m === '02' && dd === '29' ? ';BYMONTH=2;BYMONTHDAY=-1' : ''),
      'SUMMARY:' + t('День рождения: ' + who + ' 🎂'),
      'DESCRIPTION:' + t('Не забудьте поздравить! Готовые поздравления: ' + url),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT15H', 'DESCRIPTION:' + t('Завтра день рождения: ' + who), 'END:VALARM',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT9H', 'DESCRIPTION:' + t('Сегодня день рождения: ' + who), 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'den-rozhdeniya-' + who.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, '-') + '.ics';
    document.body.append(a); a.click(); a.remove();
    say('Откройте файл — событие добавится в календарь'); goal('remind');
  });

  /* ---------- Сезонный баннер на главной: data-season="12.01-01.14" (ММ.ДД-ММ.ДД) ---------- */
  $$('[data-season]').forEach(el => {
    const [from, to] = el.dataset.season.split('-').map(x => +x.replace('.', ''));
    const d = new Date(), md = (d.getMonth() + 1) * 100 + d.getDate();
    el.hidden = !(from <= to ? md >= from && md <= to : md >= from || md <= to);
  });

  /* ---------- Кнопка «Наверх» ---------- */
  const up = document.createElement('button');
  up.type = 'button'; up.className = 'totop'; up.setAttribute('aria-label', 'Наверх'); up.title = 'Наверх';
  up.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  up.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.append(up);
  const upCheck = () => up.classList.toggle('on', scrollY > 900);
  addEventListener('scroll', upCheck, { passive: true }); upCheck();

  /* ---------- Хранилище ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const favs = () => store.get('fav', []);
  const favCount = () => { const b = $('#favn'); if (b) b.textContent = favs().length || ''; };
  favCount();

  /* ---------- Действия с поздравлением ---------- */
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove(); return ok;
    }
  };
  const boxOf = el => el.closest('[data-g]');
  const cardBase = document.querySelector('[data-card]')?.dataset.card || '';   // новогодние страницы — своя открытка
  let cardName = '';  // имя для открытки (раздел «По имени»)
  let cardAge = +(document.querySelector('[data-candles]')?.dataset.candles || 0);  // свечи: страница юбилея или возраст в генераторе
  const textOf = el => { const b = boxOf(el); return b ? $('p', b).innerText.trim() : ''; };

  /* ---------- Редактирование текста в карточке ---------- */
  const startEdit = (p, btn) => {
    if (p.dataset.orig === undefined) p.dataset.orig = p.innerText.trim();
    try { p.contentEditable = 'plaintext-only'; } catch (e) {}
    if (p.contentEditable !== 'plaintext-only') p.contentEditable = 'true';
    p.classList.add('editing');
    btn.setAttribute('aria-pressed', 'true'); $('span', btn).textContent = 'Готово';
    p.focus();
    const r = document.createRange(); r.selectNodeContents(p); r.collapse(false);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  };
  const stopEdit = p => {
    const box = boxOf(p), btn = $('[data-act=edit]', box), rb = $('[data-act=reset]', box);
    p.removeAttribute('contenteditable'); p.classList.remove('editing');
    if (!p.innerText.trim()) p.textContent = p.dataset.orig;
    const t = p.innerText.trim();
    if (btn) { btn.setAttribute('aria-pressed', 'false'); $('span', btn).textContent = 'Изменить'; }
    if (rb) rb.hidden = t === p.dataset.orig;
    const id = idOf(p), list = favs(), f = list.find(x => x.id === id);
    if (f && f.text !== t) { f.text = t; store.set('fav', list); }
  };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && e.target.classList?.contains('editing')) stopEdit(e.target);
  });
  document.addEventListener('paste', e => {
    const p = e.target.closest?.('p.editing');
    if (!p || p.contentEditable === 'plaintext-only') return;
    e.preventDefault();
    document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain'));
  });
  const idOf = el => { const b = boxOf(el); return b ? b.id || $('p', b).textContent.trim().slice(0, 60) : ''; };

  const markFavs = () => {
    const ids = favs().map(f => f.id);
    $$('[data-act=fav]').forEach(b => b.setAttribute('aria-pressed', ids.includes(idOf(b))));
  };
  markFavs();

  /* ---------- Имена: пол по имени, заглавные буквы ---------- */
  const AMBI = ['саша', 'женя', 'валя', 'шура', 'саня', 'сашенька', 'женечка', 'валечка', 'слава'];
  const MALE_A = ['никита', 'илья', 'фома', 'лука', 'кузьма', 'савва', 'данила', 'гоша', 'миша', 'дима', 'вова', 'ваня', 'коля', 'лёша', 'леша', 'алёша', 'алеша',
    'серёжа', 'сережа', 'паша', 'петя', 'витя', 'толя', 'костя', 'гриша', 'тёма', 'тема', 'юра', 'боря', 'лёва', 'лева', 'федя', 'стёпа', 'степа', 'вася', 'рома',
    'антоша', 'андрюша', 'егорушка', 'ванечка', 'мишенька', 'димочка', 'игорёша', 'макс', 'папа', 'папочка', 'папуля', 'дедушка', 'деда', 'дедуля', 'сынок', 'сынуля'];
  const FEM_SOFT = ['любовь', 'нинель', 'юдифь', 'адель', 'изабель', 'эсфирь', 'рахиль', 'мать', 'дочь'];
  const guess = n => {
    const w = n.toLowerCase().trim().split(/\s+/), first = w[0] || '', last = w[1] || '';
    if (!first) return null;
    if (/(овна|евна|ична|инична)$/.test(last)) return 'f';
    if (/(ович|евич|ич)$/.test(last)) return 'm';
    if (AMBI.includes(first)) return 'ambi';
    if (MALE_A.includes(first)) return 'm';
    if (FEM_SOFT.includes(first) || /[ая]$/.test(first)) return 'f';
    return 'm';
  };
  const cap = n => n.trim().replace(/\s+/g, ' ').replace(/(^|[\s-])(\S)/g, (m0, s1, c) => s1 + c.toUpperCase());

  /* ---------- Поздравить по имени: генератор в одном окне ---------- */
  const gen = $('#gen');
  if (gen) {
    const REL = JSON.parse($('#gen-data').textContent);
    const inp = $('#nm', gen), gb = $$('[data-gender]', gen), rb = $$('[data-rel]', gen), mb = $$('[data-mood]', gen);
    const hint = $('#nhint'), card = $('.gen-card', gen), p = $('p', card), num = $('#gen-n');
    const ageI = $('#age', gen);
    if (ageI) ageI.addEventListener('input', () => show());
    const hub = /\/po-imeni\/(index\.html)?$/.test(location.pathname) || !!$('.hero');
    let gender = gen.dataset.g || 'm', rel = gen.dataset.rel || 'any', mood = 'all', idx = 0, manual = true, prevName = '';
    const fill = (tpl, name) => tpl.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m0, a, b) => gender === 'm' ? a : b).replace(/\{name\}/g, name);
    const R = () => REL.find(r => r.id === rel) || REL[0];
    // Возраст меняет не только «с N-летием»: убираем тексты не по возрасту и добавляем фразу про возраст
    const ageOf = () => { const a = parseInt(ageI?.value, 10); return a > 0 && a < 121 ? a : 0; };
    const band = a => !a ? '' : a < 14 ? 'kid' : a < 18 ? 'teen' : a < 36 ? 'young' : a < 60 ? 'mid' : 'senior';
    const AGE_BAD = {
      kid: /работ|рабоч|зарплат|карьер|вин[оа]|бокал|отпуск|ипотек|начальн|коллег|дедлайн|свидан|пенси|внук|ноч|бывш|блогер|такси|карт[аы] |денег|деньг|пробки|кофе|кровати|любви, с которой/i,
      teen: /зарплат|ипотек|начальн|коллег|дедлайн|вин[оа]|бокал|пенси|внук|кровати/i,
      young: /пенси|внук/i,
      mid: /родител|сесси|учёб|универ|тусов|ночные|экзамен|блогер|бывш/i,
      senior: /родител|сесси|учёб|универ|тусов|ночные|экзамен|дедлайн|карьер|начальн|зарплат|повышени|будильник|смелост|ошибок|блогер|бывш|такси|пятниц|лимит|рабочие сообщения|пробки|пульт|кофемашин|принтер/i
    };
    const yrs = n => n % 10 === 1 && n % 100 !== 11 ? 'год' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'года' : 'лет';
    // фразы про возраст: [на «ты», на «вы»]; {N} — число с «год/года/лет»
    const AGE_LINE = {
      kid: [['{N} — это уже совсем серьёзно! Ты так быстро растёшь, что все вокруг не успевают удивляться.', '{N} — это уже совсем серьёзно!'],
            ['Пусть в этот год будет как можно больше игр, друзей, интересных открытий и самого вкусного торта.', 'Пусть этот год будет радостным и интересным.'],
            ['Расти [смелым|смелой], [любопытным|любопытной] и [весёлым|весёлой] — и пусть все мечты сбываются!', 'Пусть все мечты сбываются!']],
      teen: [['{N} — время, когда всё по-настоящему и многое впервые. Пусть этот год принесёт верных друзей и много поводов гордиться собой.', '{N} — время, когда всё по-настоящему и многое впервые.'],
             ['В {N} кажется, что впереди целая жизнь, — так и есть. Пусть она начинается с самых ярких страниц.', 'Пусть впереди будут самые яркие страницы.']],
      young: [['{N} — отличный возраст: сил много, а самое интересное только начинается.', '{N} — отличный возраст: сил много, а самое интересное только начинается.'],
              ['Пусть в {N} хватает смелости браться за большое и лёгкости, чтобы не бояться перемен.', 'Пусть в {N} хватает смелости браться за большое и лёгкости, чтобы не бояться перемен.']],
      mid: [['{N} — возраст, когда уже многое построено, а сил хватает и на новое.', '{N} — возраст, когда уже многое построено, а сил хватает и на новое.'],
            ['В {N} особенно ценно то, что ты [сумел|сумела] сохранить: близких людей, любимое дело и умение радоваться жизни.', 'В {N} особенно ценно то, что Вы [сумели|сумели] сохранить: близких людей, любимое дело и умение радоваться жизни.']],
      senior: [['{N} — это целая жизнь, и сколько в ней тепла, которым ты делишься с близкими! Пусть годы будут к тебе бережны, а здоровье — крепким.', '{N} — это целая жизнь, и сколько в ней тепла, которым Вы делитесь с близкими! Пусть годы будут к Вам бережны, а здоровье — крепким.'],
               ['{N} — возраст мудрости и уважения. Спасибо за всё, чему ты [научил|научила] своих близких. Здоровья, бодрости и долгих-долгих лет!', '{N} — возраст мудрости и уважения. Спасибо Вам за всё, чему Вы научили своих близких. Здоровья, бодрости и долгих-долгих лет!'],
               ['Пусть каждый день в твои {N} приносит радость: солнечное утро, звонок родных, внимание и заботу тех, кто тебя любит.', 'Пусть каждый день приносит Вам радость: солнечное утро, звонок родных, внимание и заботу тех, кто Вас любит.']]
    };
    const ageText = (txt, tpl, age, i) => {
      if (!age) return txt;
      txt = txt.replace(/днём рождения/g, age + '-летием').replace(/днем рождения/g, age + '-летием');
      const lines = AGE_LINE[band(age)], vy = tpl[0].split(' ').includes('vy');
      const line = fill(lines[i % lines.length][vy ? 1 : 0], '').replace(/\{N\}/g, age + ' ' + yrs(age));
      const m = txt.match(/^[^!.?]*[!.?]\s*/);               // после первого предложения
      return m ? txt.slice(0, m[0].length) + line + (/\n/.test(m[0]) ? '\n\n' : ' ') + txt.slice(m[0].length) : line + ' ' + txt;
    };
    const pool = () => {
      const all = R().t.filter(t => mood === 'all' || t[0].split(' ').includes(mood));
      const bad = AGE_BAD[band(ageOf())];
      const ok = bad ? all.filter(t => !bad.test(t[1])) : all;
      return ok.length ? ok : all;
    };
    const addrs = REL.flatMap(r => r.addr ? [r.addr.m, r.addr.f] : []);

    const show = () => {
      // кнопки «кем приходится» меняют подпись под пол: Друг / Подруга
      rb.forEach(b => { b.textContent = b.dataset[gender]; b.setAttribute('aria-pressed', b.dataset.rel === rel); });
      gb.forEach(b => b.setAttribute('aria-pressed', b.dataset.gender === gender));
      // настроения, которых нет у этого варианта, прячем
      mb.forEach(b => { b.hidden = b.dataset.mood !== 'all' && !R().t.some(t => t[0].split(' ').includes(b.dataset.mood)); });
      if (mb.find(b => b.dataset.mood === mood)?.hidden) mood = 'all';
      mb.forEach(b => b.setAttribute('aria-pressed', b.dataset.mood === mood));
      const list = pool(); idx = ((idx % list.length) + list.length) % list.length;
      const name = cap(inp.value) || (R().addr ? R().addr[gender] : gen.dataset.name);
      cardName = name;
      if (p.isContentEditable) stopEdit(p);
      const age = ageOf();
      const txt = ageText(fill(list[idx][1], name), list[idx], age, idx);
      cardAge = age || +(document.querySelector('[data-candles]')?.dataset.candles || 0);
      p.textContent = txt; p.dataset.orig = txt;
      const reset = $('[data-act=reset]', card); if (reset) reset.hidden = true;
      card.id = `gen-${rel}-${R().t.indexOf(list[idx]) + 1}`;
      num.textContent = `Вариант ${idx + 1} из ${list.length}`;
      markFavs();
      if (hub) store.set('gen', { n: inp.value, g: gender, r: rel, m: manual });
    };
    // для мамы, папы, бабушки и дедушки подставляем обращение вместо имени, а имя возвращаем, когда выбрали другого
    const setRel = r => {
      const was = R(); rel = r; const now = R(); idx = 0; mood = 'all';
      const v = inp.value.trim();
      if (now.addr) { if (!addrs.includes(v)) prevName = v; inp.value = now.addr[gender]; }
      else if (was.addr && addrs.includes(v)) inp.value = prevName || gen.dataset.name;
      hint.textContent = '';
      show();
    };
    const onName = () => {
      const g = guess(inp.value);
      if (!manual && (g === 'm' || g === 'f')) gender = g;
      hint.textContent = g === 'ambi' && !manual ? `${cap(inp.value)} — это он или она? Выберите «Ему» или «Ей».` : '';
      show();
    };
    let tm;
    inp.addEventListener('input', () => { manual = false; clearTimeout(tm); tm = setTimeout(onName, 120); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
    gb.forEach(b => b.addEventListener('click', () => {
      const old = R().addr && R().addr[gender] === inp.value.trim();
      gender = b.dataset.gender; manual = true; hint.textContent = '';
      if (old) inp.value = R().addr[gender];   // «Мама» -> «Папа» при смене пола
      show();
    }));
    rb.forEach(b => b.addEventListener('click', () => setRel(b.dataset.rel)));
    mb.forEach(b => b.addEventListener('click', () => { mood = b.dataset.mood; idx = 0; show(); }));
    $('#gen-next').addEventListener('click', () => { idx++; show(); goal('gen_next'); });

    // ссылка вида /po-imeni/?n=Саша&g=f&r=friend или сохранённый выбор
    const q = new URLSearchParams(location.search);
    const saved = q.get('n') ? { n: q.get('n'), g: q.get('g'), r: q.get('r'), m: true } : hub && store.get('gen', null);
    if (saved && saved.n) {
      inp.value = saved.n; gender = saved.g === 'f' ? 'f' : saved.g === 'm' ? 'm' : gender;
      if (REL.some(r => r.id === saved.r)) rel = saved.r; manual = saved.m !== false;
      show();
    } else {
      cardName = inp.value;
      rb.forEach(b => b.textContent = b.dataset[gender]);
      mb.forEach(b => { b.hidden = b.dataset.mood !== 'all' && !R().t.some(t => t[0].split(' ').includes(b.dataset.mood)); });
      num.textContent = `Вариант 1 из ${pool().length}`;
    }
  }

  /* ---------- Именины: подставляем имя ---------- */
  const ndf = $('#ndform');
  if (ndf) {
    const inp = $('#ndn'), bs = $$('[data-ndg]', ndf);
    let g = ndf.dataset.g || 'm', manual = false;
    const fillT = (tpl, name) => tpl.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m0, a, b) => g === 'm' ? a : b).replace(/\{name\}/g, name);
    const render = () => {
      const name = cap(inp.value) || ndf.dataset.def; cardName = name;
      bs.forEach(b => b.setAttribute('aria-pressed', b.dataset.ndg === g));
      $$('.nd').forEach(b => b.classList.toggle('on', b.dataset.nd.toLowerCase() === name.toLowerCase()));
      $$('.g[data-tpl]').forEach(c => {
        const p = $('p', c); if (p.isContentEditable) return;
        p.textContent = fillT(c.dataset.tpl, name); p.dataset.orig = p.textContent;
        const rb = $('[data-act=reset]', c); if (rb) rb.hidden = true;
      });
    };
    const byName = () => { const x = guess(inp.value); if (!manual && (x === 'm' || x === 'f')) g = x; render(); };
    inp.addEventListener('input', () => { manual = false; byName(); });
    bs.forEach(b => b.addEventListener('click', () => { g = b.dataset.ndg; manual = true; render(); }));
    ndf.addEventListener('submit', e => { e.preventDefault(); inp.blur(); });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-nd]'); if (!b) return;
      inp.value = b.dataset.nd; manual = false; byName();
      $('.bar2')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    const qn = new URLSearchParams(location.search).get('n');
    if (qn) { inp.value = qn; byName(); } else render();
  }

  /* ---------- Поздравление картинкой (рисуем на canvas, сервер не нужен) ---------- */
  const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const wrapLines = (x, text, maxW) => {
    const out = [];
    for (const para of text.split('\n')) {
      if (!para.trim()) { out.push(''); continue; }
      let line = '';
      for (const w of para.split(/\s+/)) {
        const t = line ? line + ' ' + w : w;
        if (x.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
      }
      out.push(line);
    }
    return out;
  };
  async function drawCard(text) {
    const W = 1080, H = 1350, m = 64, c = document.createElement('canvas');
    c.width = W; c.height = H; const x = c.getContext('2d');
    try { await Promise.all([document.fonts.load('900 72px Nunito'), document.fonts.load('600 48px Nunito'), document.fonts.load('800 30px Nunito')]); } catch (e) {}
    const bg = x.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#ffd6e4'); bg.addColorStop(1, '#fff1cc');
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    let seed = 7; for (const ch of text.slice(0, 40)) seed = (seed * 31 + ch.charCodeAt(0)) % 233280;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const cols = ['#e0306a', '#ffc21a', '#5bbbe8', '#6fcf97', '#b48cf0'];
    for (let i = 0; i < 80; i++) {
      x.globalAlpha = .5; x.fillStyle = cols[i % 5];
      const px = rnd() * W, py = rnd() * H, sz = 8 + rnd() * 14;
      x.save(); x.translate(px, py); x.rotate(rnd() * 3); x.beginPath();
      if (i % 3) x.rect(-sz / 2, -sz / 4, sz, sz / 2); else x.arc(0, 0, sz / 2, 0, 7);
      x.fill(); x.restore();
    }
    x.globalAlpha = 1;
    const top = 290, sheetH = H - top - m;
    x.save(); x.shadowColor = 'rgba(150,40,80,.2)'; x.shadowBlur = 50; x.shadowOffsetY = 18; x.fillStyle = '#fff';
    x.beginPath(); x.roundRect(m, top, W - 2 * m, sheetH, 48); x.fill(); x.restore();
    const src = ($('.cat-hero img') || $('.scene .s-cake') || $('.logo img'))?.src;
    const pic = src && await loadImg(src);
    if (pic) x.drawImage(pic, W / 2 - 165, 24, 330, 330);
    x.textAlign = 'center';
    const body = text.trim();
    let y0 = top + 110;
    if (!/^с\s+дн[её]м\s+рождения/i.test(body)) {
      x.fillStyle = '#e0306a'; x.font = '900 72px Nunito, sans-serif'; x.fillText('С днём рождения!', W / 2, top + 150); y0 = top + 210;
    }
    const boxH = top + sheetH - 110 - y0, maxW = W - 2 * m - 130;
    let fs = 56, lines = [], lh = 0;
    for (; fs >= 24; fs -= 2) { x.font = `600 ${fs}px Nunito, sans-serif`; lines = wrapLines(x, body, maxW); lh = fs * 1.42; if (lines.length * lh <= boxH) break; }
    x.fillStyle = '#2b2233';
    let y = y0 + Math.max(0, (boxH - lines.length * lh) / 2) + fs;
    for (const l of lines) { x.fillText(l, W / 2, y); y += l ? lh : lh * .5; }
    x.font = '800 30px Nunito, sans-serif'; x.fillStyle = '#c4adb9';
    x.fillText('♥  своими словами', W / 2, top + sheetH - 48);
    return c;
  }
  const modal = document.createElement('div');
  modal.className = 'imgm'; modal.hidden = true;
  modal.innerHTML = `<div class="imgm-box" role="dialog" aria-modal="true" aria-label="Поздравление картинкой">
    <img alt="Поздравление картинкой" width="1080" height="1350">
    <p class="muted">На телефоне можно нажать на картинку и удерживать, чтобы сохранить её.</p>
    <div class="imgm-acts"><a class="btn main" data-dl download="s-dnem-rozhdeniya.png">Скачать</a><button class="btn soft" type="button" data-share hidden>Отправить</button><button class="btn soft" type="button" data-close>Закрыть</button></div></div>`;
  document.body.append(modal);
  let imgUrl = '', imgFile = null, lastFocus = null;
  const closeImage = () => { modal.hidden = true; if (imgUrl) URL.revokeObjectURL(imgUrl); imgUrl = ''; lastFocus?.focus(); };
  async function showImage(text) {
    lastFocus = document.activeElement;
    say('Рисуем открытку…');
    const c = await drawCard(text);
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    if (!blob) { say('Не получилось нарисовать картинку'); return; }
    imgUrl = URL.createObjectURL(blob);
    imgFile = new File([blob], 's-dnem-rozhdeniya.png', { type: 'image/png' });
    $('img', modal).src = imgUrl; $('[data-dl]', modal).href = imgUrl;
    $('[data-share]', modal).hidden = !(navigator.canShare && navigator.canShare({ files: [imgFile] }));
    modal.hidden = false; $('[data-close]', modal).focus();
  }
  modal.addEventListener('click', async e => {
    if (e.target === modal || e.target.closest('[data-close]')) closeImage();
    if (e.target.closest('[data-share]')) { try { await navigator.share({ files: [imgFile] }); } catch (e2) {} }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeImage(); });

  // «Отправить»: на телефоне — системное меню «Поделиться» (там WhatsApp, Telegram, Viber, СМС),
  // на компьютере — своё меню со ссылками на мессенджеры.
  const sm = document.createElement('div'); sm.className = 'send-menu'; sm.setAttribute('role', 'menu'); sm.hidden = true; document.body.append(sm);
  const closeSend = () => { sm.hidden = true; };
  const sendMenu = async (b, t) => {
    const page = location.origin + location.pathname;
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      goal('send', { via: 'system', page: location.pathname });
      try { await navigator.share({ text: t }); } catch (e2) {}
      return;
    }
    if (!sm.hidden && sm._for === b) { closeSend(); return; }
    const u = encodeURIComponent(page), x = encodeURIComponent(t);
    const items = [
      ['wa', 'WhatsApp', 'https://wa.me/?text=' + x],
      ['tg', 'Telegram', 'https://t.me/share/url?url=' + u + '&text=' + x],
      ['vk', 'ВКонтакте', 'https://vk.com/share.php?url=' + u + '&title=' + x],
      ['ok', 'Одноклассники', 'https://connect.ok.ru/offer?url=' + u + '&title=' + x],
      ['vb', 'Viber', 'viber://forward?text=' + x]];
    sm.innerHTML = items.map(([k, n, h]) => `<a role="menuitem" class="sm-${k}" href="${h}" target="_blank" rel="noopener" data-via="${k}">${n}</a>`).join('')
      + '<button type="button" role="menuitem" data-via="copy">Скопировать текст</button>';
    sm._for = b; sm._text = t; sm.hidden = false;
    const r = b.getBoundingClientRect(), w = sm.offsetWidth, h = sm.offsetHeight;
    let left = Math.min(Math.max(8, r.left), innerWidth - w - 8), top = r.bottom + 6;
    if (top + h > innerHeight - 8) top = r.top - h - 6;
    sm.style.left = left + scrollX + 'px'; sm.style.top = top + scrollY + 'px';
  };
  sm.addEventListener('click', async e => {
    const a = e.target.closest('[data-via]'); if (!a) return;
    goal('send', { via: a.dataset.via, page: location.pathname });
    if (a.dataset.via === 'copy') { say(await copy(sm._text) ? 'Скопировано — вставьте в сообщение' : 'Не получилось скопировать'); }
    else if (a.dataset.via !== 'wa' && a.dataset.via !== 'tg' && a.dataset.via !== 'vb') { copy(sm._text); say('Текст скопирован — вставьте его в сообщение'); }
    closeSend();
  });
  document.addEventListener('click', e => { if (!sm.hidden && !sm.contains(e.target) && !e.target.closest('[data-act=send],[data-oc=send]')) closeSend(); });
  // открытки-картинки: «Отправить» — на телефоне сам файл через системное меню, на компьютере — ссылка на картинку
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-oc]'); if (!b) return;
    if (b.dataset.oc === 'dl') { goal('otk_download', { page: location.pathname }); return; }
    e.preventDefault();
    const url = location.origin + b.dataset.img;
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      goal('otk_send', { via: 'system', page: location.pathname });
      try {
        const blob = await (await fetch(b.dataset.img)).blob(), file = new File([blob], b.dataset.img.split('/').pop(), { type: 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file] });
        else await navigator.share({ url });
      } catch (e2) {}
      return;
    }
    sendMenu(b, url);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSend(); });
  addEventListener('resize', closeSend);

  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const t = textOf(b), act = b.dataset.act;
    const G = { copy: 'copy', img: 'image', card: 'card_open', link: 'link_copy', fav: 'fav', edit: 'edit' };
    if (G[act] && !(act === 'edit' && b.getAttribute('aria-pressed') === 'true')) goal(G[act], { page: location.pathname, gen: !!b.closest('#gen') });
    if (act === 'edit') {
      const p = $('p', boxOf(b));
      if (p.isContentEditable) stopEdit(p); else { startEdit(p, b); say('Меняйте текст прямо в карточке'); }
      return;
    }
    if (act === 'reset') {
      const p = $('p', boxOf(b)); p.textContent = p.dataset.orig; stopEdit(p); say('Вернули исходный текст');
      return;
    }
    if (act === 'img') { e.preventDefault(); showImage(t); return; }
    if (act === 'link') {
      e.preventDefault();
      const id = boxOf(b).id, u = location.href.split('#')[0] + '#' + id;
      try { history.replaceState(null, '', '#' + id); } catch (e2) {}
      say(await copy(u) ? 'Ссылка на поздравление скопирована' : 'Не получилось скопировать ссылку');
      return;
    }
    if (act === 'copy') { e.preventDefault(); say(await copy(t) ? 'Скопировано — вставьте в сообщение' : 'Не получилось скопировать: выделите текст вручную'); }
    if (act === 'send') { e.preventDefault(); sendMenu(b, t); return; }
    if (act === 'card') b.href = (cardBase ? cardBase + '?' : '/otkrytka/?') + 'text=' + encodeURIComponent(t) + (cardName ? '&name=' + encodeURIComponent(cardName) : '') + (cardAge ? '&candles=' + cardAge : '');
    if (act === 'foto') { b.href = '/otkrytka-s-foto/?text=' + encodeURIComponent(t) + (cardName ? '&name=' + encodeURIComponent(cardName) : '') + photoOcc(b); goal('photo_open'); }
    if (act === 'fav') {
      const id = idOf(b); let list = favs();
      if (list.some(f => f.id === id)) { list = list.filter(f => f.id !== id); say('Убрано из избранного'); }
      else { list.unshift({ id, text: t, from: location.pathname, title: document.querySelector('h1')?.textContent || '' }); say('Сохранено в избранном'); }
      store.set('fav', list); markFavs(); favCount();
      if (b.closest('#favlist')) renderFavs();
    }
  });

  /* ---------- Фильтры на странице раздела ---------- */
  const fb = $$('[data-f]');
  const items = $$('.list .g');
  const cnt = $('#count');
  const word = n => n % 10 === 1 && n % 100 !== 11 ? 'поздравление' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'поздравления' : 'поздравлений';
  const listEl = $('.list[data-more]'), more = $('#more');
  const step = listEl ? +listEl.dataset.more : Infinity;
  let lim = step, cur = 'all';
  const target = location.hash.length > 1 ? items.findIndex(g => g.id === decodeURIComponent(location.hash.slice(1))) : -1;
  if (target >= lim) lim = Math.ceil((target + 1) / step) * step;
  const apply = f => {
    cur = f; let n = 0;
    items.forEach(g => {
      const match = f === 'all' || (g.dataset.t || '').split(' ').includes(f);
      g.hidden = !(match && n < lim); if (match) n++;
    });
    fb.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    if (cnt) cnt.textContent = n + ' ' + word(n);
    if (more) { more.hidden = n <= lim; more.textContent = 'Показать ещё ' + Math.min(step, n - lim); }
  };
  fb.forEach(b => b.addEventListener('click', () => { lim = step; apply(b.dataset.f); }));
  if (more) more.addEventListener('click', () => {
    const first = items.filter(g => g.hidden && (cur === 'all' || (g.dataset.t || '').split(' ').includes(cur)))[0];
    lim += step; apply(cur);
    if (first) { first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: true }); }
  });
  if (fb.length) apply('all');
  const toList = () => $('.bar2')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const qf = new URLSearchParams(location.search).get('f');
  if (qf && items.some(g => (g.dataset.t || '').split(' ').includes(qf))) { apply(qf); setTimeout(toList, 60); }
  $$('#year-cal [data-f]').forEach(b => b.addEventListener('click', toList));
  const reveal = () => {
    const i = location.hash.length > 1 ? items.findIndex(g => g.id === decodeURIComponent(location.hash.slice(1))) : -1;
    if (i < 0) return;
    if (items[i].hidden) { lim = Math.max(step, Math.ceil((i + 1) / step) * step); apply('all'); }
    setTimeout(() => items[i].scrollIntoView({ block: 'center' }), 50);
  };
  if (target >= 0) reveal();
  addEventListener('hashchange', reveal);

  /* ---------- Поиск по разделам ---------- */
  const si = $('#q'), sug = $('#sug');
  if (si && sug) {
    let act = -1, res = [];
    const draw = () => {
      const q = si.value.trim().toLowerCase();
      res = q ? SECTIONS.filter(s => (s[1] + ' ' + s[2]).toLowerCase().includes(q)).slice(0, 7) : [];
      act = res.length ? 0 : -1;
      sug.innerHTML = res.length
        ? res.map((s, i) => `<a href="/${s[0]}/" class="${i === act ? 'act' : ''}"><img src="/assets/img/${s[3] || s[0]}.webp" alt="" width="32" height="32">${s[1]}</a>`).join('')
        : q ? '<span class="muted" style="display:block;padding:8px 10px">Такого раздела пока нет — попробуйте «маме» или «коротко»</span>' : '';
      sug.classList.toggle('on', !!q);
    };
    si.addEventListener('input', draw);
    si.addEventListener('keydown', e => {
      const links = $$('a', sug);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!links.length) return; act = (act + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links.forEach((l, i) => l.classList.toggle('act', i === act)); }
      if (e.key === 'Enter' && links[act]) { e.preventDefault(); location.href = links[act].href; }
      if (e.key === 'Escape') { sug.classList.remove('on'); si.blur(); }
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search')) sug.classList.remove('on'); });
  }

  /* ---------- Страница «Избранное» ---------- */
  const fl = $('#favlist');
  function renderFavs() {
    const list = favs();
    fl.innerHTML = list.length ? list.map(f => `<article class="g" data-g id="${esc(f.id)}"><div class="meta"><span>${esc(f.title || 'Поздравление')}</span></div><p>${esc(f.text)}</p>
      <div class="acts"><button class="btn main sm" data-act="copy"><svg><use href="#i-copy"/></svg>Скопировать</button><button class="btn soft sm" data-act="edit" aria-pressed="false"><svg><use href="#i-edit"/></svg><span>Изменить</span></button><button class="btn soft sm" data-act="img"><svg><use href="#i-image"/></svg>Картинкой</button><a class="btn soft sm" data-act="card" href="/otkrytka/">В открытке</a><a class="btn soft sm" data-act="foto" href="/otkrytka-s-foto/">С фото</a>
      <button class="btn soft sm" data-act="send" aria-haspopup="menu"><svg><use href="#i-send"/></svg>Отправить</button>
      <button class="btn soft sm icon fav" data-act="fav" aria-label="Убрать из избранного" aria-pressed="true"><svg viewBox="0 0 24 24"><use href="#i-heart"/></svg></button></div></article>`).join('')
      : `<div class="empty"><img src="/assets/img/envelope.webp" alt="" width="140" height="140"><h3>Здесь пока пусто</h3><p class="muted">Нажмите на сердечко у любого поздравления, и оно сохранится здесь.</p><a class="btn main" href="/">Выбрать поздравление</a></div>`;
  }
  if (fl) renderFavs();

  /* ---------- Живая 3D-композиция: мышь и прокрутка ---------- */
  const scene = $('.scene');
  if (scene && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const hero = scene.closest('section');
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = scene.getBoundingClientRect();
      scene.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      scene.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => { scene.style.setProperty('--mx', 0); scene.style.setProperty('--my', 0); });
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => { scene.style.setProperty('--sy', Math.min(scrollY, 800).toFixed(0)); ticking = false; });
    }, { passive: true });
  }

  /* ---------- Открытка: переход ---------- */
  const mf = $('#maker');
  if (mf) mf.addEventListener('submit', e => {
    e.preventDefault();
    const name = mf.name.value.trim(), from = mf.from.value.trim();
    if (!name) { mf.name.focus(); say('Впишите имя именинника'); return; }
    const q = new URLSearchParams({ name }); if (from) q.set('from', from);
    location.href = '/otkrytka/?' + q;
  });
}

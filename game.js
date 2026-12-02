'use strict';

const abbreviations = [
  ["МЧС", "Министерство по чрезвычайным ситуациям"],
  ["РЖД", "Российские железные дороги"],
  ["ДНК", "Дезоксирибонуклеиновая кислота"],
  ["ГТО", "Готов к труду и обороне"],
  ["ЭКГ", "Электрокардиограмма"],
  ["ЖКХ", "Жилищно-коммунальное хозяйство"],
  ["ОГЭ", "Основной государственный экзамен"],
  ["СБП", "Система быстрых платежей"],
  ["ЛЭП", "Линия электропередачи"],
  ["МФЦ", "Многофункциональный центр"],
  ["ТЦ", "Торговый центр"],
  ["ПДД", "Правила дорожного движения"],
  ["ГЭС", "Гидроэлектростанция"],
  ["РФС", "Российский футбольный союз"],
  ["ЭДО", "Электронный документооборот"],
  ["ВВС", "Военно-воздушные силы"],
  ["ВАЗ", "Волжский автомобильный завод"],
  ["СМИ", "Средства массовой информации"],
  ["ГК РФ", "Гражданский кодекс Российской Федерации"],
  ["СИЗ", "Средства индивидуальной защиты"],
  ["ОРВИ", "Острая респираторная вирусная инфекция"],
  ["НДС", "Налог на добавленную стоимость"],
  ["АПК", "Агропромышленный комплекс"],
  ["ИП", "Индивидуальный предприниматель"],
  ["РНК", "Рибонуклеиновая кислота"],
  ["АЗС", "Автозаправочная станция"],
  ["ТО", "Техническое обслуживание"],
  ["ЦИК", "Центральная избирательная комиссия"],
  ["ВВП", "Валовой внутренний продукт"],
  ["НЛО", "Неопознанный летающий объект"],
  ["СМС", "Служба коротких сообщений"],
  ["ЧП", "Чрезвычайное происшествие"],
  ["МГУ", "Московский государственный университет"],
  ["АЭС", "Атомная электростанция"],
  ["КПД", "Коэффициент полезного действия"],
  ["ШОС", "Шанхайская организация сотрудничества"],
  ["ОСАГО", "Обязательное страхование автогражданской ответственности"],
  ["ДТП", "Дорожно-транспортное происшествие"],
  ["ПВЗ", "Пункт выдачи заказов"],
  ["ЦБ", "Центральный банк"],
  ["СНИЛС", "Страховой номер индивидуального лицевого счёта"],
  ["АТС", "Автоматическая телефонная станция"],
  ["КВН", "Клуб весёлых и находчивых"],
  ["НИИ", "Научно-исследовательский институт"],
  ["БАД", "Биологически активная добавка"],
  ["СНТ", "Садоводческое некоммерческое товарищество"],
  ["ЧС", "Чрезвычайная ситуация"],
  ["ВУЗ", "Высшее учебное заведение"],
  ["ЦОД", "Центр обработки данных"],
  ["ИНН", "Идентификационный номер налогоплательщика"],
  ["ВНЖ", "Вид на жительство"],
  ["ООН", "Организация Объединённых Наций"],
  ["ОЗУ", "Оперативное запоминающее устройство"],
  ["КБЖУ", "Калории, белки, жиры и углеводы"],
  ["ЦСКА", "Центральный спортивный клуб армии"],
  ["ЕГЭ", "Единый государственный экзамен"],
  ["СНГ", "Содружество Независимых Государств"],
  ["МКС", "Международная космическая станция"],
  ["ФНС", "Федеральная налоговая служба"],
  ["ГМО", "Генетически модифицированный организм"],
  ["ФИО", "Фамилия, имя, отчество"],
  ["СДВГ", "Синдром дефицита внимания и гиперактивности"],
  ["УЗИ", "Ультразвуковое исследование"],
  ["КТ", "Компьютерная томография"],
  ["МРТ", "Магнитно-резонансная томография"],
  ["ЛФК", "Лечебная физкультура"],
  ["ИКТ", "Информационно-коммуникационные технологии"],
  ["ОКР", "Обсессивно-компульсивное расстройство"],
  ["ЖКТ", "Желудочно-кишечный тракт"],
  ["ЦНС", "Центральная нервная система"],
  ["ГИБДД", "Государственная инспекция безопасности дорожного движения"],
  ["ПТС", "Паспорт транспортного средства"],
  ["СТС", "Свидетельство о регистрации транспортного средства"],
  ["МКАД", "Московская кольцевая автомобильная дорога"],
  ["КАД", "Кольцевая автомобильная дорога"],
  ["ДВС", "Двигатель внутреннего сгорания"],
  ["КПП", "Коробка переключения передач"],
  ["АКПП", "Автоматическая коробка переключения передач"],
  ["ПТФ", "Противотуманные фары"],
  ["ГБО", "Газобаллонное оборудование"],
  ["ОМС", "Обязательное медицинское страхование"],
  ["ДМС", "Добровольное медицинское страхование"],
  ["ЗАГС", "Запись актов гражданского состояния"],
  ["СФР", "Социальный фонд России"],
  ["ФССП", "Федеральная служба судебных приставов"],
  ["ФАС", "Федеральная антимонопольная служба"],
  ["МВД", "Министерство внутренних дел"],
  ["МИД", "Министерство иностранных дел"],
  ["ФСБ", "Федеральная служба безопасности"],
  ["СК РФ", "Следственный комитет Российской Федерации"],
  ["ООО", "Общество с ограниченной ответственностью"],
  ["АО", "Акционерное общество"],
  ["ПАО", "Публичное акционерное общество"],
  ["НКО", "Некоммерческая организация"],
  ["НДФЛ", "Налог на доходы физических лиц"],
  ["УСН", "Упрощённая система налогообложения"],
  ["ИИС", "Индивидуальный инвестиционный счёт"],
  ["НПФ", "Негосударственный пенсионный фонд"],
  ["ОГРН", "Основной государственный регистрационный номер"],
  ["БИК", "Банковский идентификационный код"],
  ["ЭП", "Электронная подпись"],
  ["ЭЦП", "Электронная цифровая подпись"],
  ["ТК РФ", "Трудовой кодекс Российской Федерации"],
  ["УК РФ", "Уголовный кодекс Российской Федерации"],
  ["НК РФ", "Налоговый кодекс Российской Федерации"],
  ["КоАП", "Кодекс об административных правонарушениях"],
  ["ГОСТ", "Государственный стандарт"],
  ["ТУ", "Технические условия"],
  ["СанПиН", "Санитарные правила и нормы"],
  ["СНиП", "Строительные нормы и правила"],
  ["ТСЖ", "Товарищество собственников жилья"],
  ["ЖСК", "Жилищно-строительный кооператив"],
  ["ТЭЦ", "Теплоэлектроцентраль"],
  ["ГРЭС", "Государственная районная электростанция"],
  ["КЭС", "Конденсационная электростанция"],
  ["ВИЭ", "Возобновляемые источники энергии"],
  ["КИП", "Контрольно-измерительные приборы"],
  ["СКУД", "Система контроля и управления доступом"],
  ["ИБП", "Источник бесперебойного питания"],
  ["ЧПУ", "Числовое программное управление"],
  ["ПК", "Персональный компьютер"],
  ["ПЗУ", "Постоянное запоминающее устройство"],
  ["ЦП", "Центральный процессор"],
  ["ОС", "Операционная система"],
  ["ПО", "Программное обеспечение"],
  ["СУБД", "Система управления базами данных"],
  ["БД", "База данных"],
  ["ГИС", "Геоинформационная система"],
  ["САПР", "Система автоматизированного проектирования"],
  ["ЧПС", "Чистая приведённая стоимость"],
  ["ВПР", "Всероссийские проверочные работы"],
  ["ГИА", "Государственная итоговая аттестация"],
  ["СПО", "Среднее профессиональное образование"],
  ["ФГОС", "Федеральный государственный образовательный стандарт"],
  ["РАН", "Российская академия наук"],
  ["ВАК", "Высшая аттестационная комиссия"],
  ["МФТИ", "Московский физико-технический институт"],
  ["МИФИ", "Московский инженерно-физический институт"],
  ["МГИМО", "Московский государственный институт международных отношений"],
  ["РГГУ", "Российский государственный гуманитарный университет"],
  ["ЕАЭС", "Евразийский экономический союз"],
  ["ЕС", "Европейский союз"],
  ["ВОЗ", "Всемирная организация здравоохранения"],
  ["ВТО", "Всемирная торговая организация"],
  ["МВФ", "Международный валютный фонд"],
  ["МОК", "Международный олимпийский комитет"],
  ["ФИФА", "Международная федерация футбола"],
  ["УЕФА", "Союз европейских футбольных ассоциаций"],
  ["КХЛ", "Континентальная хоккейная лига"],
  ["НХЛ", "Национальная хоккейная лига"],
  ["РПЛ", "Российская премьер-лига"],
  ["БРС", "Быстроразъёмное соединение"],
  ["РГО", "Русское географическое общество"],
  ["РБК", "РосБизнесКонсалтинг"],
  ["ВГТРК", "Всероссийская государственная телевизионная и радиовещательная компания"],
  ["РТР", "Российское телевидение и радио"],
  ["РИА", "Российское информационное агентство"],
  ["ЦДТ", "Центр детского творчества"],
  ["РГБ", "Российская государственная библиотека"],
  ["ГМИИ", "Государственный музей изобразительных искусств"],
  ["МХАТ", "Московский Художественный академический театр"],
  ["ВДНХ", "Выставка достижений народного хозяйства"],
  ["ГЭСН", "Государственные элементные сметные нормы"],
  ["БТИ", "Бюро технической инвентаризации"],
  ["ЕГРН", "Единый государственный реестр недвижимости"],
  ["ДЮСШ", "Детско-юношеская спортивная школа"],
  ["БПЛА", "Беспилотный летательный аппарат"],
  ["ГЛОНАСС", "Глобальная навигационная спутниковая система"],
  ["ЦУП", "Центр управления полётами"],
  ["РКК", "Ракетно-космическая корпорация"],
  ["НИОКР", "Научно-исследовательские и опытно-конструкторские работы"],
  ["ОКБ", "Опытно-конструкторское бюро"],
  ["ЛВС", "Локальная вычислительная сеть"],
  ["ОРС", "Отдел рабочего снабжения"],
  ["ВЧ", "Высокая частота"],
  ["УКВ", "Ультракороткие волны"],
  ["СВЧ", "Сверхвысокая частота"],
  ["ПВХ", "Поливинилхлорид"],
  ["ДСП", "Древесно-стружечная плита"],
  ["ОСП", "Ориентированно-стружечная плита"],
  ["ДВП", "Древесноволокнистая плита"],
  ["ГКЛ", "Гипсокартонный лист"],
  ["ЛКМ", "Лакокрасочные материалы"],
  ["СИП", "Самонесущий изолированный провод"],
  ["ППУ", "Пенополиуретан"],
  ["РКО", "Расчётно-кассовое обслуживание"],
  ["ТКО", "Твёрдые коммунальные отходы"],
  ["ТБО", "Твёрдые бытовые отходы"],
  ["ПДК", "Предельно допустимая концентрация"],
  ["ОТК", "Отдел технического контроля"],
  ["БЖД", "Безопасность жизнедеятельности"],
  ["СОУТ", "Специальная оценка условий труда"],
  ["ТМЦ", "Товарно-материальные ценности"],
  ["ФОТ", "Фонд оплаты труда"],
  ["МРОТ", "Минимальный размер оплаты труда"],
  ["ГСМ", "Горюче-смазочные материалы"],
  ["НЗП", "Незавершённое производство"],
  ["ОТ", "Охрана труда"],
  ["РФ", "Российская Федерация"],
  ["СССР", "Союз Советских Социалистических Республик"],
  ["РСФСР", "Российская Советская Федеративная Социалистическая Республика"],
  ["ГДР", "Германская Демократическая Республика"],
  ["ФРГ", "Федеративная Республика Германия"],
  ["США", "Соединённые Штаты Америки"],
  ["КНР", "Китайская Народная Республика"],
  ["КНДР", "Корейская Народно-Демократическая Республика"],
  ["АССР", "Автономная Советская Социалистическая Республика"],
  ["ОАЭ", "Объединённые Арабские Эмираты"],
  ["ЮАР", "Южно-Африканская Республика"],
  ["РФФИ", "Российский фонд фундаментальных исследований"]
];

const pips = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const el = id => document.getElementById(id);
const dice = el('die');
const actions = el('actions');
const entries = el('entries');
const answer = el('answer');
const winScore = 5;
const scoreboard = el('scoreboard');
const setup = el('setup');
const game = el('game');
const countOptions = [...el('player-count').querySelectorAll('input')];
const colors = ['#ffc55a', '#ffa78f', '#a8d7f0', '#b9db94', '#e3bdf3', '#f4a8c6'];
const defaultName = index => 'Игрок ' + (index + 1);
const defaultNames = [defaultName(0), defaultName(1)];
const preferences = readStorage('abr.players');
let names = Array.isArray(preferences) && preferences.length >= 2 && preferences.length <= 6 &&
  preferences.every(name => typeof name === 'string' && name.trim() && name.length <= 24)
  ? preferences : defaultNames;

const history = readStorage('abr.deck');
let bag = Array.isArray(history?.bag) && history.bag.length % 5 === 0 &&
  history.bag.every(index => Number.isInteger(index) && index >= 0 && index < abbreviations.length) &&
  new Set(history.bag).size === history.bag.length ? history.bag : [];
const seenCards = new Set(Array.isArray(history?.seen) ? history.seen : []);
let card;
let scores;
let player;
let turnNumber;
let face;
let selected;
let phase;
let rollTimer;
let rollAnimation;

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The game can still run when browser storage is unavailable.
  }
}

function shuffledIndexes() {
  const indexes = abbreviations.map((_, index) => index);
  for (let index = indexes.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[other]] = [indexes[other], indexes[index]];
  }
  return indexes;
}

function cardKey(indexes) {
  return indexes.map(index => abbreviations[index][0]).sort().join('|');
}

function drawCard() {
  if (!bag.length) {
    // Pick a complete shuffled deck with no combinations previously shown.
    do {
      bag = shuffledIndexes();
    } while (bag.some((_, index) => index % 5 === 0 && seenCards.has(cardKey(bag.slice(index, index + 5)))));
  }
  const indexes = bag.splice(0, 5);
  seenCards.add(cardKey(indexes));
  saveStorage('abr.deck', { bag, seen: [...seenCards] });
  card = indexes.map(index => abbreviations[index]);
}

function renderScores() {
  const goal = document.createElement('span');
  goal.className = 'goal';
  goal.textContent = 'до ' + winScore;
  scoreboard.classList.toggle('multi', names.length > 2);
  const panels = names.map((name, index) => {
    const panel = document.createElement('div');
    panel.className = 'player';
    panel.style.setProperty('--accent', colors[index]);
    const current = index === player;
    panel.classList.toggle('active', current && phase !== 'won');
    panel.classList.toggle('winner', current && phase === 'won');

    const dot = document.createElement('i');
    dot.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = name;
    if (current) {
      const status = document.createElement('small');
      status.textContent = phase === 'won' ? 'Победа' : 'Ходит';
      label.append(status);
    }
    const score = document.createElement('strong');
    score.textContent = scores[index];
    panel.append(dot, label, score);
    return panel;
  });
  if (names.length === 2) panels.splice(1, 0, goal);
  else panels.unshift(goal);
  scoreboard.replaceChildren(...panels);
}

function paintDie(value) {
  const dots = pips[value].map(position => {
    const dot = document.createElement('i');
    dot.className = 'pip';
    dot.style.gridRow = Math.floor(position / 3) + 1;
    dot.style.gridColumn = position % 3 + 1;
    return dot;
  });
  dice.replaceChildren(...dots);
}

function action(label, handler, className = 'primary', disabled = false) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.disabled = disabled;
  button.addEventListener('click', handler);
  actions.append(button);
}

function render(moveFocus = false) {
  renderScores();
  el('cardNumber').textContent = '№ ' + String(turnNumber).padStart(2, '0');
  el('turn').textContent = phase === 'won' ? 'Партия завершена' : 'Ходит: ' + names[player];
  el('turn').style.color = colors[player];
  entries.replaceChildren(...card.map(([abbreviation], index) => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'entry' + (index === selected ? ' selected' : '');
    button.disabled = phase !== 'choose';
    const number = document.createElement('span');
    number.textContent = index + 1;
    const name = document.createElement('strong');
    name.textContent = abbreviation;
    button.append(number, name);
    button.addEventListener('click', () => select(index));
    row.append(button);
    return row;
  }));

  const instruction = el('instruction');
  answer.hidden = phase !== 'revealed';
  answer.textContent = phase === 'revealed' ? card[selected][1] : '';
  actions.replaceChildren();
  switch (phase) {
    case 'ready':
      instruction.textContent = 'Твой бросок';
      action('Бросить кубик', roll);
      break;
    case 'rolling':
      instruction.textContent = 'Кубик катится…';
      action('Бросить кубик', roll, 'primary', true);
      break;
    case 'choose':
      instruction.textContent = 'Выпало 6. Выбери строку';
      break;
    case 'guess':
      instruction.textContent = 'Как расшифровать ' + card[selected][0] + '?';
      action('Показать ответ', reveal);
      break;
    case 'revealed':
      instruction.textContent = card[selected][0];
      action('Верно', () => judge(true));
      action('Мимо', () => judge(false), 'secondary');
      break;
    case 'won':
      instruction.textContent = 'Победа: ' + names[player] + '!';
      action('Реванш', start);
      break;
  }
  el('announcement').textContent = [
    el('turn').textContent,
    phase === 'guess' ? 'Выпало ' + face + '.' : '',
    instruction.textContent,
    answer.textContent
  ].filter(Boolean).join(' ');
  if (moveFocus) {
    const nextControl = phase === 'choose' ? entries.querySelector('button') : actions.querySelector('button');
    nextControl?.focus({ preventScroll: true });
  }
}

function select(index) {
  selected = index;
  phase = 'guess';
  render(true);
}

function roll() {
  if (phase !== 'ready') return;
  phase = 'rolling';
  render();
  face = Math.floor(Math.random() * 6) + 1;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    dice.classList.add('rolling');
    rollAnimation = setInterval(() => paintDie(Math.floor(Math.random() * 6) + 1), 100);
  }
  rollTimer = setTimeout(() => {
    clearInterval(rollAnimation);
    dice.classList.remove('rolling');
    paintDie(face);
    if (face === 6) {
      phase = 'choose';
      render(!game.hidden && !document.querySelector('dialog[open]'));
    } else {
      selected = face - 1;
      phase = 'guess';
      render(!game.hidden && !document.querySelector('dialog[open]'));
    }
  }, reduced ? 0 : 520);
}

function reveal() {
  phase = 'revealed';
  render(true);
}

function judge(correct) {
  if (correct) scores[player]++;
  if (scores[player] === winScore) {
    phase = 'won';
  } else {
    player = (player + 1) % names.length;
    turnNumber++;
    selected = null;
    phase = 'ready';
    drawCard();
  }
  render(true);
}

function start(event) {
  clearTimeout(rollTimer);
  clearInterval(rollAnimation);
  dice.classList.remove('rolling');
  scores = names.map(() => 0);
  player = 0;
  turnNumber = 1;
  selected = null;
  phase = 'ready';
  drawCard();
  paintDie(5);
  render(Boolean(event));
}

el('help').addEventListener('click', () => el('rules').showModal());
el('reset').addEventListener('click', () => {
  el('restart').returnValue = '';
  el('restart').showModal();
});
el('restart').addEventListener('close', event => {
  if (event.target.returnValue === 'reset') start(event);
});
const nameInputs = colors.map((_, index) => {
  const label = document.createElement('label');
  label.className = 'setup-field';
  const caption = document.createElement('span');
  caption.textContent = defaultName(index);
  const marker = document.createElement('i');
  marker.style.backgroundColor = colors[index];
  marker.setAttribute('aria-hidden', 'true');
  caption.prepend(marker);
  label.append(caption);
  const input = document.createElement('input');
  input.type = 'text';
  input.maxLength = 24;
  input.autocomplete = 'off';
  input.enterKeyHint = 'done';
  input.placeholder = defaultName(index);
  label.append(input);
  el('name-fields').append(label);
  return input;
});

function selectedCount() {
  return Number(countOptions.find(option => option.checked).value);
}

function updateSetup() {
  const count = selectedCount();
  const editing = phase !== undefined;
  const changingCount = count !== names.length;
  nameInputs.forEach((input, index) => {
    input.parentElement.hidden = index >= count;
    input.disabled = index >= count;
  });
  el('setup-note').hidden = !editing || !changingCount;
  el('cancel-setup').hidden = !editing;
  el('save-setup').textContent = editing && !changingCount ? 'Сохранить имена' : 'Начать игру';
}

function prepareSetup() {
  countOptions.find(option => Number(option.value) === names.length).checked = true;
  nameInputs.forEach((input, index) => {
    input.value = names[index] === defaultName(index) ? '' : (names[index] ?? '');
  });
  updateSetup();
}

function showGame() {
  setup.hidden = true;
  game.hidden = false;
  window.scrollTo(0, 0);
}

el('settings').addEventListener('click', () => {
  prepareSetup();
  game.hidden = true;
  setup.hidden = false;
  el('setup-title').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
el('player-count').addEventListener('change', updateSetup);
el('cancel-setup').addEventListener('click', () => {
  showGame();
  el('settings').focus();
});
el('setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const nextNames = nameInputs.slice(0, selectedCount()).map((input, index) =>
    input.value.trim() || defaultName(index));
  const newGame = phase === undefined || nextNames.length !== names.length;
  names = nextNames;
  saveStorage('abr.players', names);
  showGame();
  if (newGame) start(event);
  else render(true);
});

prepareSetup();

'use strict';

const cards = [
  [['МЧС', 'Министерство по чрезвычайным ситуациям'], ['РЖД', 'Российские железные дороги'], ['ДНК', 'Дезоксирибонуклеиновая кислота'], ['ГТО', 'Готов к труду и обороне'], ['ЭКГ', 'Электрокардиограмма']],
  [['ЖКХ', 'Жилищно-коммунальное хозяйство'], ['ОГЭ', 'Основной государственный экзамен'], ['СБП', 'Система быстрых платежей'], ['ЛЭП', 'Линия электропередачи'], ['МФЦ', 'Многофункциональный центр']],
  [['ТЦ', 'Торговый центр'], ['ПДД', 'Правила дорожного движения'], ['ГЭС', 'Гидроэлектростанция'], ['РФС', 'Российский футбольный союз'], ['ЭДО', 'Электронный документооборот']],
  [['ВВС', 'Военно-воздушные силы'], ['ВАЗ', 'Волжский автомобильный завод'], ['СМИ', 'Средства массовой информации'], ['ГК РФ', 'Гражданский кодекс Российской Федерации'], ['СИЗ', 'Средства индивидуальной защиты']],
  [['ОРВИ', 'Острая респираторная вирусная инфекция'], ['НДС', 'Налог на добавленную стоимость'], ['АПК', 'Агропромышленный комплекс'], ['ИП', 'Индивидуальный предприниматель'], ['РНК', 'Рибонуклеиновая кислота']],
  [['АЗС', 'Автозаправочная станция'], ['ТО', 'Техническое обслуживание'], ['ЦИК', 'Центральная избирательная комиссия'], ['ВВП', 'Валовой внутренний продукт'], ['НЛО', 'Неопознанный летающий объект']],
  [['СМС', 'Служба коротких сообщений'], ['ЧП', 'Чрезвычайное происшествие'], ['МГУ', 'Московский государственный университет'], ['АЭС', 'Атомная электростанция'], ['КПД', 'Коэффициент полезного действия']],
  [['ШОС', 'Шанхайская организация сотрудничества'], ['ОСАГО', 'Обязательное страхование автогражданской ответственности'], ['ДТП', 'Дорожно-транспортное происшествие'], ['ПВЗ', 'Пункт выдачи заказов'], ['ЦБ', 'Центральный банк']],
  [['СНИЛС', 'Страховой номер индивидуального лицевого счёта'], ['АТС', 'Автоматическая телефонная станция'], ['КВН', 'Клуб весёлых и находчивых'], ['НИИ', 'Научно-исследовательский институт'], ['БАД', 'Биологически активная добавка']],
  [['СНТ', 'Садоводческое некоммерческое товарищество'], ['ЧС', 'Чрезвычайная ситуация'], ['ВУЗ', 'Высшее учебное заведение'], ['ЦОД', 'Центр обработки данных'], ['ИНН', 'Идентификационный номер налогоплательщика']],
  [['ВНЖ', 'Вид на жительство'], ['ООН', 'Организация Объединённых Наций'], ['ОЗУ', 'Оперативное запоминающее устройство'], ['КБЖУ', 'Калории, белки, жиры и углеводы'], ['ЦСКА', 'Центральный спортивный клуб армии']],
  [['ЕГЭ', 'Единый государственный экзамен'], ['СНГ', 'Содружество Независимых Государств'], ['МКС', 'Международная космическая станция'], ['ФНС', 'Федеральная налоговая служба'], ['ГМО', 'Генетически модифицированный организм']]
];

const pips = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const el = id => document.getElementById(id);
const dice = el('die');
const actions = el('actions');
const entries = el('entries');
const answer = el('answer');
const winScore = 5;
let deck = [];
let card;
let scores;
let player;
let turnNumber;
let face;
let selected;
let phase;
let rollTimer;
let rollAnimation;

function drawCard() {
  if (deck.length === 0) {
    deck = [...cards];
    for (let index = deck.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [deck[index], deck[other]] = [deck[other], deck[index]];
    }
    if (deck.at(-1) === card) [deck[0], deck[deck.length - 1]] = [deck.at(-1), deck[0]];
  }
  card = deck.pop();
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
  for (let index = 0; index < 2; index++) {
    const panel = el('player' + index);
    panel.classList.toggle('active', index === player && phase !== 'won');
    panel.classList.toggle('winner', index === player && phase === 'won');
    panel.querySelector('small').textContent = index === player ? (phase === 'won' ? 'Победа' : 'Ходит') : '';
    el('score' + index).textContent = scores[index];
  }
  el('cardNumber').textContent = '№ ' + String(turnNumber).padStart(2, '0');
  el('turn').textContent = phase === 'won' ? 'Партия завершена' : 'Ход игрока ' + (player + 1);
  el('turn').classList.toggle('coral', player === 1);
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
      instruction.textContent = 'Игрок ' + (player + 1) + ' победил!';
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
      render(!document.querySelector('dialog[open]'));
    } else {
      selected = face - 1;
      phase = 'guess';
      render(!document.querySelector('dialog[open]'));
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
    player = 1 - player;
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
  deck = [];
  scores = [0, 0];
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
start();

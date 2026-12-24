/*
 НАСТРОЙКИ КАЛЕНДАРЯ
 Дата начала: 24 декабря 2026
 Часовой пояс: GMT-8
*/

const START_DATE = "2026-12-25";
const UTC_OFFSET_MINUTES = -480;

const NOTES = [
"Я люблю тебя за твою нежность, Денечка.  ",
"Напоминание: ты невероятный, даже если сам иногда забываешь об этом.  ",
"Если бы можно было оказаться где угодно, я бы выбрала место рядом с тобой.  ",
"Ты самый заботливый и внимательный. Люблю тебя, мой Бублик.  ",
"Я люблю тебя за твоё чувство юмора и за то, как ты умеешь меня смешить.  ",
"Ты самый родной человек для меня. Люблю тебя, мой Батоня.  ",
"Я скучаю по тебе даже после долгих разговоров.  ",
"Я горжусь тобой. Ты самый старательный и вообще молодец!  ",
"Я люблю тебя за то, что рядом с тобой я могу быть самой собой. Обнимаю тебя крепко-крепко, Бегемотя.  ",
"Ты мой самый сладкий Бубляш. Люблю тебя бесконечно.  ",
"Я люблю тебя за твою силу, но ещё больше — за твою мягкость со мной.  ",
"Сегодня разрешается ничего не успевать и просто быть любимым котиком.  ",
"Мечтаю о традициях, которые у нас ещё впереди.  ",
"Ты делаешь мир вокруг теплее.  ",
"Хочу собрать с тобой коллекцию наших воспоминаний.  ",
"Ты — мой самый любимый подарок.  ",
"Тебе не нужно быть идеальным. Для меня ты особенный.  ",
"Я люблю тебя за то, что даже спустя время мне всё так же хочется выбирать тебя ",
"Ты — мой уютный уголок в большом мире.  ",
"Желаю тебе вкусного, доброго и красивого дня.  ",
"Побольше мечтаний и веры в сказку – в нашу сказку.  ",
"Спасибо за каждое наше «мы».  ",
"Пусть в твоей жизни будет столько же света, сколько ты приносишь в мою.  ",
"Самый главный сюрприз — моё огромное чувство к тебе. Я тебя люблю.  "
];

const grid = document.getElementById("windowGrid");
const modal = document.getElementById("noteModal");
const todayLabel = document.getElementById("todayLabel");
const hintText = document.getElementById("hintText");

const STORAGE_KEY = "our-little-christmas-opened-v1";

function getCalendarToday() {
  const shifted = new Date(
    Date.now() + UTC_OFFSET_MINUTES * 60000
  );

  return new Date(Date.UTC(
    shifted.getUTCFullYear(),
    shifted.getUTCMonth(),
    shifted.getUTCDate()
  ));
}

function getStartDate() {
  const [y, m, d] = START_DATE.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function getAvailableDay() {
  const diff = Math.floor(
    (getCalendarToday() - getStartDate()) / 86400000
  );

  return Math.max(0, Math.min(24, diff + 1));
}

function getOpened() {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveOpened(day) {
  const opened = new Set(getOpened());
  opened.add(day);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...opened])
  );
}

function renderCalendar() {
  const available = getAvailableDay();
  const opened = new Set(getOpened());

  grid.innerHTML = "";

  for (let day = 1; day <= 24; day++) {
    const button = document.createElement("button");

    const isOpen = day <= available;
    const wasOpened = opened.has(day);

    button.type = "button";

    button.className =
      "window " +
      (wasOpened
        ? "opened"
        : isOpen
          ? "available"
          : "locked");

    button.disabled = !isOpen;

    button.setAttribute(
      "aria-label",
      isOpen
        ? `Открыть окошко ${day}`
        : `Окошко ${day} пока закрыто`
    );

    button.innerHTML = `
      <span class="snowcap"></span>
      <span class="num">${String(day).padStart(2, "0")}</span>
    `;

    if (isOpen) {
      button.addEventListener("click", () => openNote(day));
    }

    grid.appendChild(button);
  }

  const date = getCalendarToday();

  const formatted = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    timeZone: "UTC"
  }).format(date);

  todayLabel.textContent =
    `Сегодня ${formatted} · GMT−8`;

  if (available === 0) {
    hintText.textContent =
      "Первое окошко откроется 25 декабря. Домик уже ждёт тебя  ";
  } else if (available >= 24) {
    hintText.textContent =
      "Все 24 окошка открыты. Возвращайся к любимым запискам  ";
  } else {
    hintText.textContent =
      `Открыто окошек: ${available} из 24. Новое волшебство каждый день.`;
  }
}

function openNote(day) {
  if (day > getAvailableDay()) return;

  saveOpened(day);
  renderCalendar();

  document.getElementById("noteNumber").textContent =
    String(day).padStart(2, "0");

  document.getElementById("noteTitle").textContent =
    `День ${day}`;

  document.getElementById("noteMessage").textContent =
    NOTES[day - 1];

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function closeNote() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

modal.querySelectorAll("[data-close]").forEach(element => {
  element.addEventListener("click", closeNote);
});

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    modal.classList.contains("show")
  ) {
    closeNote();
  }
});

renderCalendar();

setInterval(renderCalendar, 60000);


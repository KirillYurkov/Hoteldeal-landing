

let date = new Date();
let year = date.getFullYear();
let month = date.getMonth();
let day = date.getDate();
let bookinForm = document.querySelector(".booking__form");
// Создаём календари
let objCalendar1 = new Calendar("calendar1");
objCalendar1.createCalendar(year, month);
let objCalendar2 = new Calendar("calendar2");
objCalendar2.createCalendar(year, month);

// Получаем элементы
let calendar1 = document.querySelector(".calendar1");
let calendar2 = document.querySelector(".calendar2");

let inpWrapperIn = document.querySelector(".input__wrapper--in");
let inpWrapperOut = document.querySelector(".input__wrapper--out");
let inpIn = document.querySelector(".booking__date--in");
let inpOut = document.querySelector(".booking__date--out");
let hiddenInpIn = document.querySelector(".hidden-date--in");
let hiddenInpOut = document.querySelector(".hidden-date--out");

// Перемещаем календарь в нужный контейнер
inpWrapperIn.appendChild(calendar1);
inpWrapperOut.appendChild(calendar2);

// Обработчик кнопки
inpIn.addEventListener("click", (event) => {
  calendar1.classList.toggle("visible");
});

// Обработчик кликов по дням
calendar1.addEventListener("click", (event) => {
  if (event.target.classList.contains("calendar1__day")) {
    // Месяц и год из шапки календаря
    let curHeaderDate1 = objCalendar1.getHeaderDate();

    // Получаем текущий год и месяц из заголовка календаря как элементы массива. Деструктуризация массива
    let [monthStr, yearStr] = curHeaderDate1.split(" ");

    // Преобразуем название месяца в число (0–11)
    const months = [
      "Янв",
      "Фев",
      "Мар",
      "Апр",
      "Май",
      "Июн",
      "Июл",
      "Авг",
      "Сен",
      "Окт",
      "Ноя",
      "Дек",
    ];
    // Получаем число дня из текста элемента
    let selectDay = parseInt(event.target.textContent);

    // Получаем индекс месяца из массива Например, "Дек" → 11
    let selectMonth = months.indexOf(monthStr);
    let selectYear = parseInt(yearStr);

    // Записываем в видимый input
    inpIn.value = event.target.textContent + " " + curHeaderDate1;
    // Форматируем дату и записываем в скрытом input
    hiddenInpIn.value = objCalendar1.getFormateDate(
      selectYear,
      selectMonth,
      selectDay
    );
    console.log(hiddenInpIn.value);
    calendar1.classList.remove("visible"); // Скрываем после выбора
  }
});


// Обработчик кнопки
inpOut.addEventListener("click", (event) => {
  calendar2.classList.toggle("visible");
});

// Обработчик кликов по дням
calendar2.addEventListener("click", (event) => {
  if (event.target.classList.contains("calendar2__day")) {
    // Месяц и год из шапки календаря
    let curHeaderDate2 = objCalendar2.getHeaderDate();

    // Получаем текущий год и месяц из заголовка календаря как элементы массива. Деструктуризация массива
    let [monthStr, yearStr] = curHeaderDate2.split(" ");

    // Преобразуем название месяца в число (0–11)
    const months = [
      "Янв",
      "Фев",
      "Мар",
      "Апр",
      "Май",
      "Июн",
      "Июл",
      "Авг",
      "Сен",
      "Окт",
      "Ноя",
      "Дек",
    ];
    // Получаем число дня из текста элемента
    let selectDay = parseInt(event.target.textContent);

    // Получаем индекс месяца из массива Например, "Дек" → 11
    let selectMonth = months.indexOf(monthStr);
    let selectYear = parseInt(yearStr);

    // Записываем в видимый input
    inpOut.value = event.target.textContent + " " + curHeaderDate2;
    // Форматируем дату и записываем в скрытом input
    hiddenInpOut.value = objCalendar2.getFormateDate(
      selectYear,
      selectMonth,
      selectDay
    );
    console.log(hiddenInpOut.value);
    calendar2.classList.remove("visible"); // Скрываем после выбора
  }
});

// Отправляем данные формы
bookinForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(bookinForm);

    fetch("send_mail.php", {
        method: "POST",
        body: data  // ПРАВИЛЬНО: передаём FormData
    })
    .then(response => {
        if (!response.ok) {  // Проверяем HTTP-статус
            throw new Error(`HTTP error# ${response.status}`);
        }
        return response.json();  // Парсим JSON
    })
    .then(data => {
        if (data.success) {  // ОПЕЧАТКА БЫЛА: succcess → success
            alert("Письмо отправлено!");
            bookinForm.reset();
        } else {
            // Если есть ошибки — показываем их
            const errorMsg = data.errors 
                ? data.errors.join("\n")
                : data.error || "Неизвестная ошибка";
            alert("Ошибки:\n" + errorMsg);
        }
    })
    .catch(error => {
        console.error("Ошибка отправки:", error);
        alert("Не удалось отправить форму. Проверьте консоль (F12 → Console).");
    });
});


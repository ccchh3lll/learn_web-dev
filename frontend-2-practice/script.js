
/* 1. ВРЕМЕННЫЕ СЛОТЫ */

const SLOTS_DATA = {
    0: [
        { time: "10:00", available: true },
        { time: "11:00", available: true },
        { time: "12:00", available: false },
        { time: "13:00", available: true },
        { time: "14:00", available: true },
        { time: "15:00", available: false }
    ],

    1: [
        { time: "10:00", available: true },
        { time: "11:00", available: true },
        { time: "12:00", available: false },
        { time: "13:00", available: true },
        { time: "14:00", available: false },
        { time: "15:00", available: true }
    ],

    2: [
        { time: "10:00", available: true },
        { time: "11:00", available: false },
        { time: "12:00", available: true },
        { time: "13:00", available: true },
        { time: "14:00", available: true },
        { time: "15:00", available: false }
    ],

    3: [
        { time: "10:00", available: true },
        { time: "11:00", available: true },
        { time: "12:00", available: false },
        { time: "13:00", available: true },
        { time: "14:00", available: true },
        { time: "15:00", available: true }
    ],

    4: [
        { time: "10:00", available: false },
        { time: "11:00", available: true },
        { time: "12:00", available: true },
        { time: "13:00", available: false },
        { time: "14:00", available: true },
        { time: "15:00", available: true }
    ],

    5: [
        { time: "10:00", available: true },
        { time: "11:00", available: true },
        { time: "12:00", available: true },
        { time: "13:00", available: false },
        { time: "14:00", available: true },
        { time: "15:00", available: false }
    ],

    6: [
        { time: "10:00", available: true },
        { time: "11:00", available: false },
        { time: "12:00", available: true },
        { time: "13:00", available: true },
        { time: "14:00", available: false },
        { time: "15:00", available: true }
    ]
};


/* 2. НАЗВАНИЯ ДНЕЙ НЕДЕЛИ */

const WEEKDAYS = [
    "Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"
];


/* 3. СОСТОЯНИЕ КАЛЕНДАРЯ */

const today = new Date();
today.setHours(0, 0, 0, 0);

let currentMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);

let selectedDate = new Date(today);
let selectedTime = null;
let currentSlots = [];


/* 4. СОЗДАНИЕ СЕТКИ КАЛЕНДАРЯ */

function buildCalendarGrid(year, month) {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay();

    const offset = startDayOfWeek === 0
        ? 6
        : startDayOfWeek - 1;

    const prevMonthLastDay = new Date(
        year,
        month,
        0
    ).getDate();

    const cells = [];

    // Дни предыдущего месяца
    for (let i = offset - 1; i >= 0; i--) {
        cells.push({
            day: prevMonthLastDay - i,
            otherMonth: true
        });
    }

    // Дни текущего месяца
    for (let day = 1; day <= daysInMonth; day++) {
        cells.push({
            day: day,
            otherMonth: false
        });
    }

    // Дни следующего месяца
    const totalCells = Math.ceil(cells.length / 7) * 7;

    let nextDay = 1;

    while (cells.length < totalCells) {
        cells.push({
            day: nextDay,
            otherMonth: true
        });

        nextDay++;
    }

    // Разделение на недели
    const weeks = [];

    for (let i = 0; i < cells.length; i += 7) {
        weeks.push(cells.slice(i, i + 7));
    }

    return weeks;
}


/* 5. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ */

// Сравнение двух дат
function compareDates(date1, date2) {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
}

// Проверка доступности даты
function isSelectable(date) {
    return date.getTime() >= today.getTime();
}

// Форматирование даты
function formatDate(date) {
    return date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Получение названия месяца
function getMonthName(date) {
    return date.toLocaleDateString("ru-RU", {
        month: "long",
        year: "numeric"
    });
}

// Получение свободного времени для выбранного дня
function getSlotsForDate(date) {
    if (!date) {
        return [];
    }

    return SLOTS_DATA[date.getDay()] || [];
}


/* 6. ОТОБРАЖЕНИЕ КАЛЕНДАРЯ */

function renderCalendar() {
    const calendarGrid = document.querySelector("#calendarGrid");
    const monthName = document.querySelector("#monthName");

    if (!calendarGrid || !monthName) {
        return;
    }

    // Название месяца
    monthName.textContent = getMonthName(currentMonth);

    // Очищаем календарь
    calendarGrid.innerHTML = "";

    // Названия дней недели
    WEEKDAYS.forEach(day => {
        const weekdayElement = document.createElement("div");

        weekdayElement.textContent = day;
        weekdayElement.classList.add("weekday");

        calendarGrid.appendChild(weekdayElement);
    });

    // Получаем недели
    const weeks = buildCalendarGrid(
        currentMonth.getFullYear(),
        currentMonth.getMonth()
    );

    // Создаём кнопки дней
    weeks.forEach(week => {
        week.forEach(cell => {
            const dayElement = document.createElement("button");

            dayElement.textContent = cell.day;
            dayElement.classList.add("calendar-day");
            dayElement.type = "button";

            // Дни соседних месяцев
            if (cell.otherMonth) {
                dayElement.classList.add("other-month");
                dayElement.disabled = true;
            } else {
                const date = new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth(),
                    cell.day
                );

                // Прошедшие даты
                if (!isSelectable(date)) {
                    dayElement.disabled = true;
                }

                // Сегодняшняя дата
                if (compareDates(date, today)) {
                    dayElement.classList.add("today");
                }

                // Выбранная дата
                if (selectedDate && compareDates(date, selectedDate)) {
                    dayElement.classList.add("selected");
                }

                // Выбор даты
                dayElement.addEventListener("click", () => {
                    selectDate(date);
                });
            }

            calendarGrid.appendChild(dayElement);
        });
    });
}


/* 7. ВЫБОР ДАТЫ */

function selectDate(date) {
    if (!isSelectable(date)) {
        return;
    }

    selectedDate = new Date(date);
    selectedTime = null;

    currentSlots = getSlotsForDate(selectedDate);

    renderCalendar();
    renderTimeSlots();
    renderBookingInfo();
}


/* 8. ОТОБРАЖЕНИЕ ВРЕМЕННЫХ СЛОТОВ */

function renderTimeSlots() {
    const timeSlots = document.querySelector("#timeSlots");

    if (!timeSlots) {
        return;
    }

    timeSlots.innerHTML = "";

    // Если дата не выбрана
    if (!selectedDate) {
        timeSlots.innerHTML =
            '<p class="empty-slots">Сначала выберите дату</p>';
        return;
    }

    // Если свободного времени нет
    if (currentSlots.length === 0) {
        timeSlots.innerHTML =
            '<p class="empty-slots">На этот день нет свободных записей</p>';
        return;
    }

    // Создаём кнопки времени
    currentSlots.forEach(slot => {
        const slotElement = document.createElement("button");

        slotElement.textContent = slot.time;
        slotElement.classList.add("time-slot");
        slotElement.type = "button";

        // Занятое время
        if (!slot.available) {
            slotElement.disabled = true;
            slotElement.classList.add("occupied");
        }

        // Выбранное время
        if (selectedTime === slot.time) {
            slotElement.classList.add("selected");
        }

        // Выбор времени
        slotElement.addEventListener("click", () => {
            if (!slot.available) {
                return;
            }

            selectedTime = slot.time;

            renderTimeSlots();
            renderBookingInfo();
        });

        timeSlots.appendChild(slotElement);
    });
}


/* 9. ОБНОВЛЕНИЕ ИНФОРМАЦИИ О ЗАПИСИ */

function renderBookingInfo() {
    const selectedInfo = document.querySelector("#selectedInfo");

    if (!selectedInfo) {
        return;
    }

    if (!selectedDate) {
        selectedInfo.textContent = "Выберите дату записи";
        return;
    }

    if (!selectedTime) {
        selectedInfo.textContent =
            `${formatDate(selectedDate)} — выберите время`;
        return;
    }

    selectedInfo.textContent =
        `${formatDate(selectedDate)} в ${selectedTime}`;
}


/* 10. ПЕРЕКЛЮЧЕНИЕ МЕСЯЦЕВ */

function changeMonth(direction) {
    currentMonth = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + direction,
        1
    );

    // Сбрасываем выбранное время
    selectedTime = null;
    selectedDate = null;

    // Ищем первый доступный день месяца
    const daysInMonth = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        0
    ).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            day
        );

        if (isSelectable(date)) {
            selectedDate = date;
            break;
        }
    }

    currentSlots = getSlotsForDate(selectedDate);

    renderCalendar();
    renderTimeSlots();
    renderBookingInfo();
}


/* 11. ОБРАБОТЧИКИ СТРЕЛОК */

const monthArrows = document.querySelectorAll(".month-arrow");

monthArrows.forEach(button => {
    button.addEventListener("click", () => {
        const direction = Number(button.dataset.shift);

        changeMonth(direction);
    });
});


/* 12. КНОПКА «ДАЛЕЕ» */

const nextButton = document.querySelector("#nextButton");

if (nextButton) {
    nextButton.addEventListener("click", event => {
        event.preventDefault();

        if (!selectedDate || !selectedTime) {
            alert("Пожалуйста, выберите дату и время");
            return;
        }

        alert(
            `Вы записаны на ${formatDate(selectedDate)} в ${selectedTime}`
        );
    });
}


/* 13. ЗАПУСК ПРОГРАММЫ */

function init() {
    // Выбираем сегодняшний день
    selectedDate = new Date(today);

    // Получаем время для сегодняшнего дня
    currentSlots = getSlotsForDate(selectedDate);

    // Отображаем календарь, время и информацию
    renderCalendar();
    renderTimeSlots();
    renderBookingInfo();
}

init();

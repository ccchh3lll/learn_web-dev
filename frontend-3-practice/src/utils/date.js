// Создание сетки календаря

export function buildCalendarGrid(year, month) {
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
      day,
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


// Сравнение двух дат

export function compareDates(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}


// Проверка, можно ли выбрать дату

export function isSelectable(date, today) {
  const normalizedDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  return normalizedDate.getTime() >= today.getTime();
}
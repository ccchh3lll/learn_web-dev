// Создание сетки календаря
export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);

  // Количество дней в выбранном месяце
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Количество дней в предыдущем месяце
  const daysInPreviousMonth = new Date(year, month, 0).getDate();

  // Определяем день недели, начиная с понедельника
  const startDay = (firstDay.getDay() + 6) % 7;

  // Определяем количество ячеек календаря
  const totalCells = Math.ceil((startDay + daysInMonth) / 7) * 7;

  const days = [];

  for (let i = 0; i < totalCells; i++) {
    const dayNumber = i - startDay + 1;

    if (dayNumber < 1) {
      // Дни предыдущего месяца
      days.push({
        day: daysInPreviousMonth + dayNumber,
        otherMonth: true
      });

    } else if (dayNumber > daysInMonth) {
      // Дни следующего месяца
      days.push({
        day: dayNumber - daysInMonth,
        otherMonth: true
      });

    } else {
      // Дни текущего месяца
      days.push({
        day: dayNumber,
        otherMonth: false
      });
    }
  }

  // Разбиваем дни на недели по 7 ячеек
  const weeks = [];

  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return weeks;
}


// Сравнение двух дат
export function compareDates(date1, date2) {
  if (!date1 || !date2) {
    return false;
  }

  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}


// Проверка, можно ли выбрать дату
export function isSelectable(date, today = new Date()) {
  if (!date || !today) {
    return false;
  }

  const selected = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  const minimum = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  return selected >= minimum;
}
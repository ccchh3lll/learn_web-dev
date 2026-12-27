const WEEKDAYS = [
  "Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"
];

function Calendar({
  currentMonth,
  selectedDate,
  today,
  onDateSelect,
  onMonthChange,
  buildCalendarGrid,
  compareDates,
  isSelectable
}) {
  const weeks = buildCalendarGrid(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );

  const monthName = currentMonth.toLocaleDateString("ru-RU", {
    month: "long",
    year: "numeric"
  });

  return (
    <section className="calendar-section">

      <div className="calendar-title">
        <h2>Выберите дату</h2>
      </div>

      <div className="calendar">

        <div className="calendar-header">

          <button
            className="month-arrow"
            type="button"
            onClick={() => onMonthChange(-1)}
            aria-label="Предыдущий месяц"
          >
            &lsaquo;
          </button>

          <h3 className="month-name">{monthName}</h3>

          <button
            className="month-arrow"
            type="button"
            onClick={() => onMonthChange(1)}
            aria-label="Следующий месяц"
          >
            &rsaquo;
          </button>

        </div>

        <div className="calendar-grid">

          {WEEKDAYS.map((day) => (
            <div className="weekday" key={day}>
              {day}
            </div>
          ))}

          {weeks.flat().map((cell, index) => {
            const date = cell.otherMonth
              ? null
              : new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth(),
                  cell.day
                );

            const selectable = date
              ? isSelectable(date)
              : false;

            const classes = [
              "calendar-day",
              cell.otherMonth ? "other-month" : "",
              date && compareDates(date, today) ? "today" : "",
              date && selectedDate && compareDates(date, selectedDate)
                ? "selected"
                : ""
            ].filter(Boolean).join(" ");

            return (
              <button
                type="button"
                key={index}
                className={classes}
                disabled={!selectable}
                onClick={() => date && onDateSelect(date)}
              >
                {cell.day}
              </button>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Calendar;
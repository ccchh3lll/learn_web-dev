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

  const weekdays = [
    "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"
  ];

  const monthName = currentMonth.toLocaleDateString(
    "ru-RU",
    {
      month: "long",
      year: "numeric"
    }
  );

  return (
    <section className="calendar-section" id="calendar">

      <div className="calendar-title">
        <h2>Выберите дату</h2>
      </div>

      <div className="calendar">

        <div className="calendar-header">

          <button
            type="button"
            className="month-arrow"
            onClick={() => onMonthChange(-1)}
            aria-label="Предыдущий месяц"
          >
            &lsaquo;
          </button>

          <h3 className="month-name">
            {monthName}
          </h3>

          <button
            type="button"
            className="month-arrow"
            onClick={() => onMonthChange(1)}
            aria-label="Следующий месяц"
          >
            &rsaquo;
          </button>

        </div>

        <div className="calendar-grid">

          {weekdays.map((day) => (
            <div className="weekday" key={day}>
              {day}
            </div>
          ))}

          {weeks.flatMap((week, weekIndex) =>
            week.map((cell, dayIndex) => {

              const date = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth(),
                cell.day
              );

              const isSelected =
                !cell.otherMonth &&
                selectedDate &&
                compareDates(date, selectedDate);

              const isToday =
                !cell.otherMonth &&
                compareDates(date, today);

              const className = [
                "calendar-day",
                cell.otherMonth ? "other-month" : "",
                isSelected ? "selected" : "",
                isToday ? "today" : ""
              ].filter(Boolean).join(" ");

              return (
                <button
                  type="button"
                  key={`${weekIndex}-${dayIndex}`}
                  className={className}
                  disabled={
                    cell.otherMonth || !isSelectable(date, today)
                  }
                  onClick={() => onDateSelect(date)}
                  aria-pressed={Boolean(isSelected)}
                >
                  {cell.day}
                </button>
              );
            })
          )}

        </div>

      </div>

    </section>
  );
}

export default Calendar;
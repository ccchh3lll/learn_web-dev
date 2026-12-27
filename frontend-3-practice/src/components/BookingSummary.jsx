function BookingSummary({
  selectedDate,
  selectedTime,
  onNext
}) {
  const dateText = selectedDate
    ? selectedDate.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "Выберите дату записи";

  const summaryText = !selectedDate
    ? dateText
    : selectedTime
      ? `${dateText} в ${selectedTime}`
      : `${dateText} — выберите время`;

  return (
    <div className="booking-summary">

      <div className="summary-info">
        <span className="summary-label">
          ВАША ЗАПИСЬ
        </span>

        <span className="summary-value">
          {summaryText}
        </span>
      </div>

      <button
        type="button"
        className="next-button"
        onClick={onNext}
      >
        <span>Далее</span>
        <span className="button-arrow">&rarr;</span>
      </button>

    </div>
  );
}

export default BookingSummary;
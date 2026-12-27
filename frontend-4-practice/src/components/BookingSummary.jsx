function BookingSummary({
  selectedDate,
  selectedTime,
  onConfirm
}) {
  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "Дата не выбрана";

  const formattedDateCapitalized =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <section className="booking-summary">

      <div className="summary-content">
        <h2>Ваша запись</h2>

        <div className="summary-details">

          <div className="summary-item">
            <span className="summary-label">Дата</span>
            <span className="summary-value">
              {formattedDateCapitalized}
            </span>
          </div>

          <div className="summary-item">
            <span className="summary-label">Время</span>
            <span className="summary-value">
              {selectedTime || "Не выбрано"}
            </span>
          </div>

        </div>
      </div>

      <button
        type="button"
        className="confirm-button"
        disabled={!selectedDate || !selectedTime}
        onClick={onConfirm}
      >
        Подтвердить запись
      </button>

    </section>
  );
}

export default BookingSummary;
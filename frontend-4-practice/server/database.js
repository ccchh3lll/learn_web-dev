// «База данных» — пока обычный JS-объект.
//
// Содержит данные для страницы календаря:
//   - today — сегодняшняя дата;
//   - slotsEvenDay — слоты для чётных дней;
//   - slotsOddDay — слоты для нечётных дней.
//
// Сервер передаёт эти данные React-приложению.

const now = new Date();

export const database = {

  // Сегодняшняя дата

  today: {
    day: now.getDate(),
    month: now.getMonth(),
    year: now.getFullYear(),
  },


  // Временные слоты для чётных дней месяца

  slotsEvenDay: [
    { time: "10:00", available: true },
    { time: "10:30", available: true },
    { time: "11:00", available: true },
    { time: "11:30", available: true },
    { time: "12:00", available: false },
    { time: "13:00", available: false },
    { time: "14:30", available: true },
    { time: "15:00", available: true },
    { time: "16:00", available: true },
    { time: "17:30", available: true },
    { time: "18:00", available: true },
    { time: "19:30", available: true },
  ],


  // Временные слоты для нечётных дней месяца

  slotsOddDay: [
    { time: "10:00", available: true },
    { time: "10:30", available: true },
    { time: "11:00", available: false },
    { time: "11:30", available: true },
    { time: "12:00", available: true },
    { time: "13:00", available: true },
    { time: "14:30", available: true },
    { time: "15:00", available: true },
    { time: "16:00", available: false },
    { time: "17:30", available: true },
    { time: "18:00", available: true },
    { time: "19:30", available: true },
  ],

};
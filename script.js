const monthYearElement = document.getElementById('monthYear');
const calendarBody = document.getElementById('calendarBody');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

function renderCalendar(month, year) {
  monthYearElement.textContent = `${monthNames[month]} ${year}`;
  calendarBody.innerHTML = '';

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let date = 1;

  for (let rowIndex = 0; rowIndex < 6; rowIndex += 1) {
    const row = document.createElement('tr');

    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      const cell = document.createElement('td');

      if (rowIndex === 0 && dayIndex < firstDay) {
        cell.classList.add('empty');
      } else if (date > daysInMonth) {
        cell.classList.add('empty');
      } else {
        cell.textContent = date;

        const isToday =
          date === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear();

        if (isToday) {
          cell.classList.add('today');
        }

        if (dayIndex === 5 || dayIndex === 6) {
          cell.classList.add('weekend-day');
        }

        date += 1;
      }

      row.appendChild(cell);
    }

    calendarBody.appendChild(row);

    if (date > daysInMonth) {
      break;
    }
  }
}

prevBtn.addEventListener('click', () => {
  currentMonth -= 1;

  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear -= 1;
  }

  renderCalendar(currentMonth, currentYear);
});

nextBtn.addEventListener('click', () => {
  currentMonth += 1;

  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear += 1;
  }

  renderCalendar(currentMonth, currentYear);
});

renderCalendar(currentMonth, currentYear);

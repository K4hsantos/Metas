export function calendar() {
  const calendarDay = document.getElementById("calendar-days")

  for (let dia = 1; dia <= 31; dia++) {
    const li = document.createElement("li")
    
    li.textContent = dia

    calendarDay.appendChild(li)
  }

}
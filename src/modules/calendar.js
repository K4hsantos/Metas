// Exporta a função para ela poder ser chamada lá no seu arquivo principal (index.js).
export function calendar() {
  const calendarDay = document.getElementById("calendar-days")

  // Lista com as siglas da semana.
  const days = [
    "Dom", 
    "Seg", 
    "Ter", 
    "Qua", 
    "Qui", 
    "Sex", 
    "Sáb"
  ]

  // Pega a data e hora exatas de hoje do dispositivo.
  const exactday = new Date()

  // Criando laço para percorrer 7 dias da semana.
  for (let day = 0; day < 7; day++) {

    // Pega o dia do mês de hoje (ex: 25) e soma com o número da volta do loop.
    const dayDate = new Date(exactday)
    
    dayDate.setDate(exactday.getDate() + day) 

    const li = document.createElement("li")
    
    li.innerHTML = `<span>${days[dayDate.getDay()]}</span> <span>${dayDate.getDate()}</span>`

    calendarDay.appendChild(li)

    // Verifica se é a primeira volta do loop.
    if (day === 0) {
      li.classList.add("active")
    }

    li.addEventListener("click", ()=>{
      const activeDay = document.querySelector("#calendar-days .active")
      activeDay.classList.remove("active")
      li.classList.add("active")
    })
  }


}
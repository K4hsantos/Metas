export function saudacao() {
  // Capturando o texto de boas vindas.
  const textInitial = document.getElementById("initial-text")
  
  // pegando o horario exato
  const newText = new Date().getHours() 
  
  if (newText < 12) {
    textInitial.textContent = "Bom dia!"
  } else if (newText < 18) {
    textInitial.textContent = "Boa tarde!"
  } else {
    textInitial.textContent = "Boa noite!"
  }
}


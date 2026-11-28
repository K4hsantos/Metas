// Função para pegar os elementos (progress e #metas > ul ) do HTML.
export function metas() {
  const progress = document.querySelector("progress")
  const ulMetas = document.querySelector("#metas > ul")

// Função para atualizar a barra de progresso com o click no checkin
  function updatesProgress() {
    const checkOut = ulMetas.querySelectorAll("input[type=checkbox]").length
    const checkIn = ulMetas.querySelectorAll("input[type=checkbox]:checked").length

    // Capturando a barra de progresso
    progress.max = checkOut
    progress.value = checkIn
  }

  updatesProgress()
  ulMetas.addEventListener("change", updatesProgress)
}

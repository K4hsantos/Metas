// Função para pegar os elementos (progress e #metas > ul ) do HTML.
export function metas() {
  const progress = document.querySelector("progress")
  const ulMetas = document.querySelector("#metas > ul")

  // Capturando o botão.
  const buttonOpn = document.getElementById("open-modal")
  // Capturando a tag dialog.
  const modal = document.querySelector("#painel-meta")
  // Capturando o formulario.
  const formMeta = document.querySelector("#form-meta")
  // Capturando o input de texto.
  const text = document.querySelector("#new-metas")

  // Função para abrir o form
  function openModal() {
    modal.showModal()
  }
  buttonOpn.addEventListener("click", openModal)


  // Função para atualizar a barra de progresso com o click no checkin.
  function updatesProgress() {
    const checkOut = ulMetas.querySelectorAll("input[type=checkbox]").length
    const checkIn = ulMetas.querySelectorAll("input[type=checkbox]:checked").length

    // Capturando a barra de progresso.
    progress.max = checkOut
    progress.value = checkIn
  }

  // Função para adcionar novo texto na tela.
  function form(event) {
    event.preventDefault()

    const novaMeta = text.value.trim()
    if (novaMeta === "") {
      return
    }

    const li = document.createElement("li")
    const label = document.createElement("label")
    const input = document.createElement("input")
    const button = document.createElement("button")

    input.type = "checkbox"

    // Criando butto para usar no remove.
    button.type = "button"
    button.textContent = "X"
    button.classList.add("remove-meta")

    label.append(input, novaMeta)
    li.append(label, button)
    ulMetas.append(li)

    updatesProgress()
    modal.close()

    text.value = ""
  }

  formMeta.addEventListener("submit", form)



  updatesProgress()
  ulMetas.addEventListener("change", updatesProgress)
  
  // Função para remover a lista
  function removelist(event) {
    if (event.target.classList.contains("remove-meta")) {
      event.target.closest("li").remove()

      updatesProgress()
    }
  }
  ulMetas.addEventListener("click", removelist)
}

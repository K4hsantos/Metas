// Função principal que gerencia todas as ações das metas.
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

  // Função para abrir o modal.
  function openModal() {
    modal.showModal()
  }
  buttonOpn.addEventListener("click", openModal)

  // Função para atualizar a barra de progresso conforme os checkboxes marcados.
  function updatesProgress() {
    const checkOut = ulMetas.querySelectorAll("input[type=checkbox]").length
    const checkIn = ulMetas.querySelectorAll("input[type=checkbox]:checked").length

    // Capturando a barra de progresso.
    progress.max = checkOut
    progress.value = checkIn
  }

  // Função para criar e adicionar uma nova meta na tela ao enviar o form.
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

    // Criando button para usar no remove.
    button.type = "button"
    button.textContent = "X"
    button.classList.add("remove-meta")

    label.append(input, novaMeta)
    li.append(label, button)
    ulMetas.append(li)

    updatesProgress()
    salvarMetas()
    modal.close()

    text.value = ""
  }

  formMeta.addEventListener("submit", form)

  // Atualiza a barra e salva toda vez que marcar ou desmarcar uma meta.
  ulMetas.addEventListener("change", () => {
    updatesProgress()
    salvarMetas()
  })

  // Função para remover a meta da lista ao clicar no botão "X".
  function removelist(event) {
    if (event.target.classList.contains("remove-meta")) {
      event.target.closest("li").remove()

      updatesProgress()
      salvarMetas()
    }
  }
  ulMetas.addEventListener("click", removelist)

  // Função para pegar a data (data-date) do dia que está .active no calendário.
  function getDataAtiva() {
    const calendarDays = document.querySelector("#calendar-days .active")

    return calendarDays.dataset.date
  }

  // Função para salvar as metas do dia ativo no localStorage.
  function salvarMetas() {
    const dataAtiva = getDataAtiva()

    const textoSalvo = localStorage.getItem("minhas-metas")
    const dadosSalvos = JSON.parse(textoSalvo) || {}

    const listaDoDia = []
    const listaLi = ulMetas.querySelectorAll("li")

    listaLi.forEach((li) => {
      listaDoDia.push({
        texto: li.querySelector("label").textContent,
        feita: li.querySelector("input").checked,
      })
    })

    dadosSalvos[dataAtiva] = listaDoDia

    localStorage.setItem("minhas-metas", JSON.stringify(dadosSalvos))
  }

  // Função para buscar as metas do dia ativo no localStorage e desenhar na tela.
  function carregarMetas() {
    const dataAtiva = getDataAtiva()

    const textoSalvo = localStorage.getItem("minhas-metas")
    const dadosSalvos = JSON.parse(textoSalvo) || {}

    const metasDoDia = dadosSalvos[dataAtiva] || []

    ulMetas.innerHTML = ""

    metasDoDia.forEach((meta) => {
      const li = document.createElement("li")
      const label = document.createElement("label")
      const input = document.createElement("input")
      const button = document.createElement("button")

      button.type = "button"
      button.textContent = "X"
      button.classList.add("remove-meta")

      input.type = "checkbox"
      input.checked = meta.feita

      label.append(input, meta.texto)
      li.append(label, button)
      ulMetas.append(li)
    })

    updatesProgress()
  }

  // Entrega a função carregarMetas para o index.js repassar ao calendário.
  return carregarMetas
}
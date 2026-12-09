import {calendar} from "./modules/calendar.js"
import {metas} from "./modules/metas.js"

// Inicia o módulo de metas e guarda a função carregarMetas na constante.
const carregarMetas = metas()

// Desenha o calendário (marcando hoje como .active) e envia carregarMetas para rodar nos cliques.
calendar(carregarMetas)

// Carrega as metas de hoje na tela assim que a página abre.
carregarMetas()
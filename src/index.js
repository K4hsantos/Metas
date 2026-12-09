import {calendar} from "./modules/calendar.js"
import {metas} from "./modules/metas.js"


const carregarMetas = metas()
calendar(carregarMetas)

carregarMetas()
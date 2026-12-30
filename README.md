# Metas

Aplicação web para organizar e acompanhar metas diárias ao longo da semana, com salvamento automático no navegador, saudação dinâmica por horário e barra de progresso em tempo real.


![Preview do Metas do Dia](![alt text](image.png))

## Funcionalidades

- **Saudação dinâmica.**
- **Agenda de 7 dias.**
- **Dados isolados por data.**
- **Progresso em tempo real.**
- **Cadastro via modal nativo.**

## Organização dos módulos

O JavaScript foi separado em ES Modules com responsabilidades distintas:

- `index.js` — Orquestra a inicialização da aplicação e conecta o calendário à lista de metas.
- `modules/saudacao.js` — Lê a hora local (`new Date().getHours()`) e atualiza o texto de boas-vindas.
- `modules/calendar.js` — Gera os 7 dias a partir de hoje, controla o dia ativo (`.active`) e dispara o carregamento das metas ao trocar de data.
- `modules/metas.js` — Gerencia abertura/fechamento do modal, criação e remoção de tarefas, cálculo da barra de progresso e leitura/gravação no `localStorage`.

## O que foi praticado

- Modularização em JavaScript puro
- Manipulação do DOM e delegação de eventos
- Persistência de dados no cliente com `localStorage` e JSON
- Trabalho com datas

## Tecnologias

- HTML5
- CSS3
- JavaScript

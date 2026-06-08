🌌 App de Monitoramento Espacial | Front-end
Repositório dedicado ao aplicativo mobile do nosso sistema de Controle de Missão Espacial. O projeto foi construído como entrega da Global Solution para a matéria de Advanced Programming And Mobile Dev.

 Sobre o Projeto
Este aplicativo funciona como a interface de comando da missão. Totalmente desenvolvido em React Native com TypeScript, ele se conecta de forma dinâmica à nossa API Java (Spring Boot) para gerenciar o banco de dados H2. 

A arquitetura garante comunicação em tempo real, cobrindo o fluxo completo de dados com requisições HTTP (POST, GET, PUT e DELETE).

 O que o App faz?
Entregamos uma interface fluida e 100% navegável que permite aos operadores:
Painel Centralizado: Acompanhar leituras de módulos e sensores, histórico de eventos e painel de alertas separados por abas intuitivas.
Gerenciamento de Sensores: Cadastrar novos equipamentos de leitura que são imediatamente refletidos no backend.
Log de Eventos: Registrar o status operacional e reportar qualquer desvio nos sistemas monitorados.
Controle de Alertas: Disparar alertas com diferentes graus de risco e gravidade.
Controle Total: Editar informações incorretas ou deletar registros obsoletos direto pela interface do celular ou web.

 Stack Tecnológico
Framework Mobile: React Native gerenciado pelo Expo
Linguagem Base: TypeScript (garantindo tipagem segura com a API)
Roteamento: React Navigation
Cliente HTTP: Axios

 Rodando Localmente
Antes de começar, suba o servidor do Backend (Spring Boot) na porta padrão 8080.
Instale os pacotes do Node:
npm install

Inicie o servidor de desenvolvimento do Expo (focado para web):
npx expo start --web


---

👨‍💻 Desenvolvedores (Equipe)
Renan Melo Rosemberg — RM: 558535
Pietro Rodriguez — RM: 555899
Breno Barbosa — RM: 555348
## Execução dos Testes

### Pré-requisitos:

#### Antes de iniciar, é necessário ter instalado:

    Node.js (versão 16 ou superior)

    NPM ou Yarn

    Git (opcional, para clonar o repositório)

## Clonando o repositório
        git clone https://github.com/rafaelsr20/calc.cidadao_teste.git

        cd calc.cidadao_teste

## Instalando as dependências
    npm install
    npx playwright install


## Executando os testes
### Para rodar todos os testes automatizados:
    npx playwright test
    Executando com interface (modo visual)
    npx playwright test --ui


## Estrutura do projeto

    📦 calc.cidadao_teste
    ┣ 📂 tests
    ┃ ┗ 📜 calculadora.spec.js
    ┣ 📂 data
    ┃ ┗ 📜 massa.csv
    ┣ 📂 Artefatos
    ┃ ┣ 📜 CENARIOS.md
    ┃ ┣ 📜 PERFORMANCE.md
    ┃ ┣ 📜 PRODUTO.md
    ┃ ┣ 📜 EXECUCAO.md
    ┃ ┗ 📜 RETROSPECTIVA.md
    ┗ 📜 README.md

## Observações

    Os testes foram desenvolvidos utilizando Playwright

    Um dos cenários utiliza massa de dados externa (.csv)

    O projeto pode ser executado em qualquer ambiente compatível com Node.js

    Em caso de erro, verifique se todas as dependências foram instaladas corretamente
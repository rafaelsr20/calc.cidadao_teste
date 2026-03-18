# Mapeamento de Cenários de Teste

## Cenários Positivos

### CT01 - Cálculo com dados válidos

    Dado que o usuário informa um valor e um período permitido quando realiza o cálculo. Então o sistema deve retornar o valor corrigido corretamente  

### CT02 - Validação de período permitido

    Dado que o usuário informa um período dentro do intervalo permitido quando realiza o cálculo. Então o sistema deve processar normalmente sem apresentar erros  

---
## Cenários Negativos  

### CT03 - Campo de valor vazio

    Dado que o usuário não informa o valor quando tenta realizar o cálculo. Então o sistema deve exibir mensagem de erro  


### CT04 - Data fora do intervalo permitido

    Dado que o usuário informa uma data fora do período permitido quando tenta realizar o cálculo. Então o sistema deve impedir a operação e exibir mensagem de erro  


### CT05 - Entrada de caracteres inválidos

    Dado que o usuário insere caracteres não numéricos no campo de valor quando tenta realizar o cálculo. Então o sistema deve impedir a entrada ou exibir erro  

---
## Cenários de Borda

### CT06 - Valor muito alto

    Dado que o usuário informa um valor extremamente alto quando realiza o cálculo. Então o sistema deve processar corretamente sem falhas  


### CT07 - Valor muito baixo

    Dado que o usuário informa um valor muito baixo quando realiza o cálculo. Então o sistema deve retornar o resultado corretamente  


### CT08 - Datas no limite do sistema

    Dado que o usuário informa datas nos limites permitidos quando realiza o cálculo. Então o sistema deve processar corretamente  

---
## Análise de Usabilidade e Regras de Negócio

### CT09 - Falta de clareza no índice CDI

    Dado que o sistema apresenta o percentual do CDI quando o usuário visualiza o resultado. Então não fica explícito o período de referência do índice  

---
## Abordagem de Teste

    Foi utilizada uma abordagem baseada em teste exploratório, aliada às técnicas de partição de equivalência e análise de valor de borda para definição dos cenários.
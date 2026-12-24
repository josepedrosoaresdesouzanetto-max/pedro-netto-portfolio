# Dados e critérios de validação

O portfólio usa um [recorte estático](src/data.json). Nenhuma consulta é enviada a bancos externos pelo navegador. A origem dos números fica nos três estudos vinculados. Para atualizar o recorte, reconstrua os dados na origem, confira os totais abaixo e versione o JSON junto com o novo build.

## Vendas

As 18 barras mostram a soma mensal de `item_value` em `fact_orders` para `is_delivered`, por mês de `purchase_date` entre fevereiro de 2017 e julho de 2018. Os totais de R$ 13.221.498,11 e R$ 592.465,57 usam todo o histórico entregue. A demonstração de R$ 350 e R$ 500 usa a amostra sintética do [experimento](https://github.com/josepedrosoaresdesouzanetto-max/olist-analytics-platform/blob/main/docs/granularidade.md).

Olist e colaboradores, [Brazilian E-Commerce Public Dataset by Olist](https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce). Os valores derivados e o gráfico preservam atribuição e licença [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

## Rodovias

Os valores vêm das [contagens da PRF por UF e mês](https://github.com/josepedrosoaresdesouzanetto-max/observatorio-acidentes-transito/blob/main/relatorios/tabelas/ocorrencias_2025_uf_mes.csv). Cada linha do JSON tem UF, total de acidentes e total de acidentes com ao menos uma morte. O numerador e o denominador dos semestres devem somar os valores anuais de cada UF. Somadas, as 27 UFs devem resultar em 72.529 registros e 5.210 acidentes fatais.

## Clientes

A [consulta](https://github.com/josepedrosoaresdesouzanetto-max/inteligencia-clientes-sql) agrupa por segmento e ação, com pesos de 40%, 35% e 25%. A soma das sete contagens deve ser 1.000. A carteira é sintética. O recorte não inclui dados individuais.

## Esta versão

O teste Playwright verifica ausência de rolagem horizontal, âncoras internas, seleção de mês por clique e teclado, junção direta, alternância dos semestres e abertura de um segmento em 320, 390, 768, 1024 e 1440 pixels. Os testes rodam com JavaScript desativado na página. Os resultados são capturados em `output/playwright/`.

O currículo fica em `public/curriculo-pedro-netto.pdf`. A publicação no domínio do portfólio é independente do workflow de validação.

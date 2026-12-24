# Pedro Netto · Análise de Dados e BI

Três estudos interativos sobre problemas de medição, qualidade de dados e priorização comercial. A página usa HTML e CSS pré-renderizados. Os gráficos e seletores funcionam sem JavaScript no navegador.

[**Baixar a versão interativa em HTML**](https://github.com/josepedrosoaresdesouzanetto-max/pedro-netto-portfolio/raw/refs/heads/main/dist/pedro-netto.html) · [Currículo](public/curriculo-pedro-netto.pdf) · [LinkedIn](https://www.linkedin.com/in/pedro-netto-aaa739297/)

![Apresentação e gráfico mensal do portfólio](docs/portfolio.png)

## Estudos

| Projeto | O que explorar | Evidência |
|---|---|---|
| Olist | Selecione um dos 18 meses e compare duas maneiras de somar os itens de um pedido. | [Cálculo de GMV e teste de escala](https://github.com/josepedrosoaresdesouzanetto-max/olist-analytics-platform/blob/main/docs/granularidade.md) |
| PRF | Alterne entre 2025 e os dois semestres. O ranking mostra as cinco maiores proporções fatais. | [Agregados e limitações](https://github.com/josepedrosoaresdesouzanetto-max/observatorio-acidentes-transito/blob/main/docs/10_demonstracao.md) |
| Clientes | Abra cada segmento e confira a ação, o volume e a prioridade média na base sintética. | [Critérios de decisão](https://github.com/josepedrosoaresdesouzanetto-max/inteligencia-clientes-sql/blob/main/docs/logica_do_score.md) |

## Desenvolvimento

Use Node.js 22.12+ ou 24 e npm. O projeto usa React, TypeScript e Vite para gerar os documentos estáticos.

```sh
npm ci
npm run dev
```

## Validar a entrega

```sh
npm run lint
npm run build
npx playwright install chromium --only-shell
npm test
```

O build gera `dist/index.html` com currículo local e `dist/pedro-netto.html` para abrir como arquivo individual. Nesse segundo formato, o currículo e os links externos exigem internet. Os dois arquivos compartilham o mesmo conteúdo e os mesmos estilos incorporados.

[Validação e fontes](VALIDACAO.md) · [Testes de navegador](scripts/validate.mjs) · [Integração contínua](.github/workflows/ci.yml)

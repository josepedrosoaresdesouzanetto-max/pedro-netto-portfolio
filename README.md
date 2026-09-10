# Pedro Netto | Portfólio

Portfólio e currículo de Pedro Netto para oportunidades em Análise de Dados e BI Júnior. Três estudos de caso: Olist Analytics Platform, Observatório de Acidentes de Trânsito no Brasil e Inteligência de Clientes em SQL. PC Blackbox Watchdog aparece como projeto complementar.

## Stack e execução

React, TypeScript, Vite e CSS. Node.js 22 ou superior.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

O build exporta HTML estático com conteúdo completo: os estudos de caso usam `details/summary` nativo e as animações são CSS. Nenhum JavaScript é carregado na produção. Fontes de sistema dispensam downloads de fontes. `prefers-reduced-motion` desativa animações para quem solicita menos movimento.

## Deploy

Publicação Sites: https://pedro-netto-portfolio.peds.chatgpt.site

Vercel: importar este repositório, selecionar `main` como Production Branch e usar `pedro-netto-portfolio` como Project Name. `vercel.json` já define build e diretório. A integração Git nativa faz deploy automático a cada push na `main` após essa conexão. A autenticação e importação Vercel permanecem externas enquanto não houver sessão autorizada disponível. Não é necessário inserir secrets no código.

GitHub Actions valida lint e build a cada push e pull request. O workflow de validação não publica na Vercel sozinho.

## Conteúdo e fontes

O layout e as animações foram adaptados diretamente do código da referência fornecida pelo proprietário: https://pedro-netto-dados.peds.chatgpt.site. A referência permanece separada e não foi modificada.

Números e limitações conferidos em 10/09/2026 nos READMEs, relatórios e código dos repositórios:

- https://github.com/josepedrosoaresdesouzanetto-max/olist-analytics-platform
- https://github.com/josepedrosoaresdesouzanetto-max/observatorio-acidentes-transito
- https://github.com/josepedrosoaresdesouzanetto-max/inteligencia-clientes-sql
- https://github.com/josepedrosoaresdesouzanetto-max/PC-Blackbox-Watchdog

Olist: sem PBIX montado e validado; gráficos e métricas são do dataset histórico. Observatório: 2026 parcial; nenhum endereço público de Streamlit encontrado. Clientes SQL: base sintética, regras heurísticas, sem previsão de Machine Learning.

Currículo: versão Olist atualizada em 10/09/2026, fornecida no contexto autorizado, preservada integralmente em `public/curriculo-pedro-netto.pdf`. Experiências e formação refletem esse PDF. Para atualizar, substitua o arquivo conservando o nome.

Edite o hero em `src/App.tsx`, estudos de caso e demais seções em `src/Sections.tsx`, e estilos em `src/style.css`.

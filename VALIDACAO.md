# Validação — 10/09/2026

- Build de produção e lint concluídos com sucesso.
- HTML pré-renderizado com três estudos de caso completos, sem JavaScript no carregamento de produção.
- Comparação visual em navegador real com o código original recuperado da referência. A URL original exige login; sua versão fonte foi renderizada localmente para a comparação lado a lado.
- Arial/Helvetica e Georgia, paleta, composição das seções e CSS original usados como base direta. Contraste textual e legibilidade ajustados; conteúdo atualizado altera a altura de alguns blocos.
- Animações originais: órbita externa 24 s, interna 18 s, cartões flutuantes 4 s. `prefers-reduced-motion` preservado.
- Quadros de navegador de 1440, 1366, 768, 390 e 320 px inspecionados. Após correção, não há transbordamento horizontal em 320 px, inclusive com os três estudos expandidos. Os quadros usam o mesmo HTML/CSS de produção.
- Abertura dos três estudos de caso por clique e teclado testada. Âncoras internas resolvem IDs existentes.
- Download do PDF retornou HTTP 200 e `application/pdf`. SHA-256 idêntico ao arquivo de origem: `3e5f79e394506c51a4d57a80c1e2cc4bc6dec2da214d4650ee718ea6a31a318b`.
- GitHub e repositórios consultados diretamente. LinkedIn resolve para o destino solicitado, porém exige login para exibir o perfil neste navegador; o conteúdo do perfil não foi validado por trás dessa tela.
- Alertas antigos de `createRoot` durante edição/HMR foram identificados como exclusivos da prévia de desenvolvimento. A produção é HTML estático sem React em execução.
- Vercel exige autenticação. Nenhum deploy Vercel ou integração Git automática é alegado como concluído; o projeto tem configuração pronta para importação da branch `main`.

## Proveniência das métricas

Olist: commit `53377fae22d232bb4a7f7962ebedf959aa955f43`, README, `reports/business/metrics.json`, relatório executivo e auditoria final.

Observatório: commit `512315870c23a68693446dc092539a0e7f5ed302`, README e relatório final. DuckDB não foi incluído na stack deste estudo por não ter sido confirmado na implementação consultada.

Clientes SQL: commit `13fb9f44c5c6416bd62aa94d329e34f674f24f6d`, README, lógica do score, resultados e SQL de segmentação.

Resultados são de projetos pessoais, sem equivalência a experiência profissional contratada. Olist usa dados históricos; PRF inclui 2026 parcial; Clientes SQL usa base sintética.

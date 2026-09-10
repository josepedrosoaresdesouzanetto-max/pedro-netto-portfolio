const github = "https://github.com/josepedrosoaresdesouzanetto-max";
export const projects = [
  {
    number: "02",
    label: "Análise de dados • Segurança viária",
    title: "Observatório de Acidentes de Trânsito no Brasil",
    slug: "observatorio-acidentes-transito",
    tags: ["Python", "SQL", "Pandas", "Streamlit", "Plotly"],
    metric: "175.459",
    metricLabel: "ocorrências tratadas",
    description:
      "Investigação de dados públicos da PRF com análise temporal, geográfica e de fatalidade. Pipeline, verificações de qualidade, visualizações e dashboard Streamlit para execução local.",
    finding:
      "MG lidera em volume, com 22.622 acidentes. MA apresenta a maior proporção de ocorrências fatais: 19,14%. Volume absoluto ≠ proporção de fatalidade; associação ≠ causalidade.",
    note: "Recorte: 2024, 2025 e 2026 parcial. O ano parcial não é diretamente comparável aos anos completos.",
  },
  {
    number: "03",
    label: "Banco de dados • Inteligência comercial",
    title: "Inteligência de Clientes em SQL",
    slug: "inteligencia-clientes-sql",
    tags: ["SQL", "SQLite", "Python", "CTEs", "Views", "Customer Analytics"],
    metric: "1.000",
    metricLabel: "clientes em base sintética",
    description:
      "Segmentação e priorização de clientes com regras de negócio explícitas, scores auditáveis e precedência entre segmentos. Python automatiza a carga e a validação; SQL organiza a lógica analítica.",
    finding:
      "35 clientes estratégicos, 160 em risco de evasão e 127 com potencial de upgrade, segundo as regras heurísticas do case.",
    note: "Dados sintéticos. As classificações demonstram regras de segmentação; não são previsões de churn nem resultados comerciais reais.",
  },
];
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tag-list">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function RepoLink({
  slug,
  label = "Ver projeto no GitHub",
}: {
  slug: string;
  label?: string;
}) {
  return (
    <a
      className="project-link"
      href={`${github}/${slug}`}
      target="_blank"
      rel="noreferrer"
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}
export function ProjectDetails() {
  return (
    <>
      <div className="olist-details">
        <div
          className="evidence-grid"
          aria-label="Indicadores do projeto Olist"
        >
          {[
            ["72", "regras de Data Quality"],
            ["36", "testes locais aprovados"],
            ["7", "Data Marts"],
          ].map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <details className="case-details">
          <summary>
            Explorar estudo de caso <span aria-hidden="true">+</span>
          </summary>
          <div className="case-body">
            <div className="case-grid">
              <div>
                <h4>O problema</h4>
                <p>
                  Pedidos, itens, pagamentos e avaliações têm granularidades
                  diferentes. Uni-los diretamente pode inflar indicadores;
                  exceções nas fontes exigem tratamento rastreável.
                </p>
              </div>
              <div>
                <h4>A solução</h4>
                <p>
                  Pipeline em Python e SQL com ingestão de CSV, API REST e
                  Excel, staging tipada em DuckDB e agregações por
                  granularidade. O modelo reúne 6 dimensões, 6 fatos e 7 Data
                  Marts.
                </p>
              </div>
            </div>
            <div className="architecture">
              <h4>Arquitetura do projeto</h4>
              <ol>
                {[
                  "CSV + API + Excel",
                  "Ingestão",
                  "Staging",
                  "Data Quality",
                  "Transformação",
                  "Modelo dimensional",
                  "Data Marts",
                  "Power BI",
                ].map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="case-grid">
              <div>
                <h4>Resultados e principais achados</h4>
                <p>
                  GMV entregue de <strong>R$ 13.221.498,11</strong>, sem frete,
                  e ticket médio de <strong>R$ 137,04</strong>. São métricas do
                  dataset histórico, sem atribuição de impacto financeiro ao
                  projeto.
                </p>
                <p>
                  <strong>93,23%</strong> das entregas elegíveis ocorreram no
                  prazo. O review médio é 4,29 nos pedidos pontuais e 2,27 nos
                  atrasados: uma associação, sem conclusão causal. 533 sellers
                  concentram pelo menos 80% do GMV entregue.
                </p>
              </div>
              <div>
                <h4>Qualidade dos dados</h4>
                <p>
                  Validações de chaves, integridade, completude e conciliação
                  financeira, com quarentena e rollback. A execução documenta 11
                  regras com ocorrências e nenhuma falha crítica; as exceções
                  permanecem rastreáveis.
                </p>
                <p>
                  <strong>Power BI em preparação.</strong> Power Query,
                  relacionamentos, DAX e especificação estão no repositório.
                  Montagem e validação no Desktop pendentes; não há PBIX
                  finalizado.
                </p>
              </div>
            </div>
            <div className="case-grid">
              <div>
                <h4>Destaque técnico</h4>
                <p>
                  Dez reconciliações independentes com CSV e Decimal validam as
                  métricas do modelo. Testes exercitam schema drift, precisão,
                  integridade, idempotência e rollback; CI executa lint e
                  fixtures sintéticas.
                </p>
              </div>
              <div>
                <h4>Decisão metodológica</h4>
                <p>
                  Itens e pagamentos são agregados por pedido antes dos joins
                  para evitar dupla contagem. O SLA exclui entregas sem
                  timestamp; cenários sintéticos de metas não entram nos
                  resultados históricos.
                </p>
              </div>
            </div>
            <Tags
              items={[
                "REST API",
                "Excel",
                "Power BI",
                "Power Query",
                "DAX",
                "Pytest",
                "GitHub Actions",
                "CI",
              ]}
            />
            <div className="project-links">
              <RepoLink
                slug="olist-analytics-platform/blob/main/reports/business/executive_summary.md"
                label="Resultados e metodologia"
              />
            </div>
            <p className="source-note">
              Fonte: dataset público Olist/Kaggle, compras observadas de 2016 a
              2018; API IBGE. Metas em Excel são cenários sintéticos, separados
              dos resultados históricos. Projeto independente, sem vínculo
              profissional com a Olist.
            </p>
          </div>
        </details>
        <RepoLink slug="olist-analytics-platform" />
      </div>
      {projects.map((p, i) => (
        <article className="project-card" key={p.slug}>
          <div className="project-number">{p.number}</div>
          <div className="project-main">
            <p className="project-label">{p.label}</p>
            <h3>{p.title}</h3>
            <p className="project-description">{p.description}</p>
            <Tags items={p.tags} />
            <details className="case-details">
              <summary>
                Explorar estudo de caso <span aria-hidden="true">+</span>
              </summary>
              <div className="case-body">
                <h4>O problema</h4>
                <p>
                  {i === 0
                    ? "Quais fatores aparecem associados à ocorrência de acidentes fatais nas rodovias federais brasileiras? Contagens por estado, sozinhas, não explicam a gravidade."
                    : "Como organizar uma carteira de clientes em grupos acionáveis, com critérios de relacionamento, risco e oportunidade que possam ser explicados e reproduzidos?"}
                </p>
                <h4>O que eu construí</h4>
                <p>
                  {i === 0
                    ? "Pipeline em Python e Pandas para padronizar CSVs públicos da PRF, criar variáveis temporais e de gravidade e gerar dimensões, fatos e agregações. Consultas SQL, gráficos, relatório técnico e dashboard Streamlit com filtros por ano, UF e rodovia completam a investigação."
                    : "Carga automatizada de CSV para SQLite, schema com restrições de integridade e consultas com CTEs. Views publicam métricas, scores e um segmento final por cliente; Python executa os scripts e verifica a carga dos 1.000 registros."}
                </p>
                <h4>Principais resultados</h4>
                <p className="project-finding">{p.finding}</p>
                {i === 0 ? (
                  <div className="result-line">
                    <span>
                      <strong>73.156</strong> ocorrências em 2024
                    </span>
                    <span>
                      <strong>72.529</strong> ocorrências em 2025
                    </span>
                    <span>
                      <strong>29.774</strong> em 2026 parcial
                    </span>
                  </div>
                ) : (
                  <div className="result-line">
                    <span>
                      <strong>35</strong> estratégicos
                    </span>
                    <span>
                      <strong>160</strong> em risco de evasão
                    </span>
                    <span>
                      <strong>127</strong> potencial de upgrade
                    </span>
                  </div>
                )}
                <h4>Destaque técnico</h4>
                <p>
                  {i === 0
                    ? "A variável acidente_fatal é derivada do número de mortos: uma ocorrência é fatal quando registra ao menos uma morte. Manifestos com hashes SHA-256 mantêm a rastreabilidade das fontes; testes verificam limpeza e campos derivados."
                    : "Scores calculados em SQL separam relacionamento, risco e oportunidade. A prioridade geral combina 40% de relacionamento, 35% de oportunidade e 25% de (100 − risco), com pesos e limiares documentados."}
                </p>
                <h4>Decisões metodológicas</h4>
                <p>
                  {i === 0
                    ? "Contagem absoluta mede volume; a proporção de ocorrências fatais mede a participação de acidentes com mortes no recorte. Não equivale ao risco por quilômetro percorrido. A análise descreve associações, sem demonstrar causalidade, e identifica 2026 como parcial."
                    : "A precedência entre regras produz um único segmento final, evitando sobreposição. Unicidade, faixas e utilização do limite são verificadas. São classificações heurísticas e reproduzíveis sobre dados sintéticos, sem modelo de Machine Learning ou previsão validada de evasão."}
                </p>
                <p className="source-note">{p.note}</p>
                {i === 0 && (
                  <p className="source-note">
                    O dashboard Streamlit está disponível no código para
                    execução local. Nenhuma URL pública de dashboard foi
                    encontrada no repositório.
                  </p>
                )}
              </div>
            </details>
            <RepoLink slug={p.slug} />
            <p className="source-note">
              {i === 0
                ? "Dados públicos da PRF · 2024, 2025 e 2026 parcial."
                : "Base sintética · Regras heurísticas e reproduzíveis."}
            </p>
          </div>
          <div className="project-metric">
            <strong>{p.metric}</strong>
            <span>{p.metricLabel}</span>
          </div>
        </article>
      ))}
      <aside className="complementary">
        <div>
          <p className="project-label">
            Projeto complementar • Automação e observabilidade
          </p>
          <h3>PC Blackbox Watchdog</h3>
          <p>
            Coleta e correlação de eventos do Windows em PowerShell, com
            heartbeat e relatórios locais para investigar falhas.
          </p>
        </div>
        <RepoLink slug="PC-Blackbox-Watchdog" label="Conhecer projeto" />
      </aside>
    </>
  );
}
const skills = [
  ["Análise", ["Python", "Pandas", "SQL"]],
  ["Banco e Analytics", ["DuckDB", "SQLite"]],
  [
    "BI e visualização",
    ["Power BI", "Power Query", "DAX", "Streamlit", "Plotly"],
  ],
  ["Engenharia", ["ETL", "REST APIs", "CSV", "Excel", "Parquet"]],
  [
    "Qualidade",
    ["Data Quality", "Pytest", "Reconciliação", "Schema validation"],
  ],
  ["Desenvolvimento", ["Git", "GitHub", "GitHub Actions", "CI"]],
] as const;
export function Skills() {
  return (
    <section className="skills section" id="competencias">
      <div className="section-label">03 / COMPETÊNCIAS</div>
      <div className="skills-content">
        <div>
          <h2>
            Ferramentas são o meio.
            <br />
            <span>Resolver é o objetivo.</span>
          </h2>
          <p>
            Raciocínio analítico, organização e comunicação para conduzir o
            caminho da base bruta à apresentação dos resultados.
          </p>
          <p className="skill-note">
            Power BI: preparação de modelo, Power Query e DAX, com validação no
            Desktop em desenvolvimento.
          </p>
        </div>
        <div className="skill-groups">
          {skills.map(([area, items]) => (
            <div key={area}>
              <h3>{area}</h3>
              <div className="skill-cloud">
                {items.map((t, i) => (
                  <span className={i === 0 ? "featured" : ""} key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="workflow">
        {[
          ["Entender", "o problema"],
          ["Preparar", "os dados"],
          ["Analisar", "os padrões"],
          ["Comunicar", "os resultados"],
        ].map(([a, b], i) => (
          <div key={a}>
            <span>0{i + 1}</span>
            <strong>{a}</strong>
            <small>{b}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Career() {
  return (
    <section className="career section" id="trajetoria">
      <div className="section-label">04 / TRAJETÓRIA</div>
      <div className="career-content">
        <h2>
          Experiência com pessoas.
          <br />
          <span>Atenção à informação.</span>
        </h2>
        <p className="career-intro">
          Minha experiência profissional anterior é em atendimento ao cliente,
          com organização de registros, qualidade cadastral e rastreabilidade em
          sistemas corporativos.
        </p>
        <div className="career-row">
          <div>
            <h3>Porto</h3>
            <span>10/2024 — 11/2025</span>
          </div>
          <div>
            <h4>Agente de Atendimento ao Cliente</h4>
            <p>
              Registro e acompanhamento de solicitações em CRM, manutenção do
              histórico de demandas e atualização de cadastros com atenção à
              precisão das informações.
            </p>
          </div>
        </div>
        <div className="career-row">
          <div>
            <h3>Datamétrica</h3>
            <span>08/2023 — 09/2024</span>
          </div>
          <div>
            <h4>Operador de Telemarketing Receptivo</h4>
            <p>
              Atualização de cadastros, organização de retornos e agendamentos e
              documentação de atendimentos para dar continuidade às
              solicitações.
            </p>
          </div>
        </div>
        <div className="education">
          <span className="section-label">FORMAÇÃO</span>
          <h3>Ensino Médio Completo</h3>
          <p>CEESU · 2019</p>
        </div>
        <a
          className="button primary"
          href="/curriculo-pedro-netto.pdf"
          download
        >
          Baixar currículo <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section className="contact section" id="contato">
      <p className="eyebrow light">
        <span /> Disponível para oportunidades
      </p>
      <h2>
        Vamos transformar dados
        <br />
        em uma boa decisão?
      </h2>
      <p>
        Busco minha primeira oportunidade em Análise de Dados ou BI Júnior e
        oportunidades de estágio em Dados, Power BI e Analytics.
      </p>
      <a
        className="button lime"
        href="mailto:josepedrosoaresdesouzanetto@gmail.com"
      >
        Vamos conversar <span aria-hidden="true">↗</span>
      </a>
      <a
        className="email-link"
        href="mailto:josepedrosoaresdesouzanetto@gmail.com"
      >
        josepedrosoaresdesouzanetto@gmail.com
      </a>
      <div className="contact-links">
        <a href={github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/pedro-netto-aaa739297/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn ↗
        </a>
        <a href="/curriculo-pedro-netto.pdf" download>
          Baixar currículo ↓
        </a>
      </div>
    </section>
  );
}

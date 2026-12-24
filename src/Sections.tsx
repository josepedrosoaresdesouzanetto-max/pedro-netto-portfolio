import data from "./data.json";
import type { ReactNode } from "react";

export const github = "https://github.com/josepedrosoaresdesouzanetto-max";
const olist = github + "/olist-analytics-platform";
const prf = github + "/observatorio-acidentes-transito";
const clients = github + "/inteligencia-clientes-sql";

const br = (n: number, decimals = 0) =>
  n.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
function monthLabel(month: string) {
  const [year, value] = month.split("-");
  return new Date(+year, +value - 1, 1)
    .toLocaleDateString("pt-BR", { month: "short", year: "numeric" })
    .replace(" de ", " ");
}

export function SalesChart() {
  const months = data.months as [string, number][];
  return (
    <figure className="sales">
      <figcaption>Olist · Valor dos itens entregues</figcaption>
      <p className="hint">Selecione um mês para consultar o total sem frete.</p>
      <fieldset className="histogram">
        <legend className="sr">GMV por mês de compra</legend>
        {months.map(([period, amount], i) => {
          const label = monthLabel(period);
          return (
            <label className="column" key={period}>
              <input
                name="month"
                type="radio"
                className="sr"
                defaultChecked={i === 9}
                value={period}
                aria-label={label + ", R$ " + br(amount, 2)}
              />
              <span
                aria-hidden="true"
                style={{ height: amount / 10000 + "%" }}
              />
              <strong>
                R$ {br(amount, 2)} <small>{label}</small>
              </strong>
            </label>
          );
        })}
      </fieldset>
      <div className="axis">
        <span>fev. 2017</span>
        <span>jul. 2018</span>
      </div>
      <p className="source">
        Fonte ·{" "}
        <a href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce">
          Olist / Kaggle
        </a>{" "}
        ·{" "}
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">
          CC BY-NC-SA 4.0
        </a>
      </p>
    </figure>
  );
}

function Switch({
  name,
  legend,
  labels,
  panels,
}: {
  name: string;
  legend: string;
  labels: string[];
  panels: ReactNode[];
}) {
  return (
    <fieldset className="switch">
      <legend>{legend}</legend>
      {labels.map((label, i) => (
        <label key={label}>
          <input
            type="radio"
            className="sr"
            name={name}
            value={i}
            defaultChecked={i === 0}
          />
          <span>{label}</span>
        </label>
      ))}
      {panels.map((node, i) => (
        <div key={i} className="panel">
          {node}
        </div>
      ))}
    </fieldset>
  );
}

function Joins() {
  const choices = ["Por pedido", "Junção direta"];
  return (
    <Switch
      legend="Como somar os itens?"
      name="join"
      labels={choices}
      panels={choices.map((_, i) => (
        <div className="example">
          <div className="number">
            R$ {i ? "500" : "350"}
            <small> GMV calculado</small>
          </div>
          <div className="blocks" aria-hidden="true">
            <span>150</span>
            {!!i && <span className="double">+150</span>}
            <span>200</span>
          </div>
          <p>
            {i
              ? "Os dois pagamentos do pedido A repetem seus itens. O total sobe R$ 150 sem nenhuma venda adicional."
              : "O pedido A tem itens de R$ 100 e R$ 50. O pedido B tem um item de R$ 200. Cada item entra uma vez na soma."}
          </p>
          <small>Exemplo sintético · Dois pedidos entregues</small>
        </div>
      ))}
    />
  );
}

function States() {
  return (
    <Switch
      name="period"
      legend="Proporção de acidentes fatais em 2025"
      labels={["Ano todo", "Jan–jun", "Jul–dez"]}
      panels={data.prf.map((period) => {
        const top = (period.rows as [string, number, number][])
          .slice()
          .sort((a, b) => b[2] / b[1] - a[2] / a[1])
          .slice(0, 5);
        return (
          <div className="ranking">
            <p>
              Brasil · <b>{br(period.fatal)}</b> fatais em{" "}
              <b>{br(period.total)}</b> ocorrências
            </p>
            {top.map(([uf, total, fatal]) => (
              <div className="rank" key={uf}>
                <b>{uf}</b>
                <span className="bar">
                  <i
                    style={{
                      width: (((fatal / total) * 100) / 30) * 100 + "%",
                    }}
                  />
                </span>
                <span>{br((100 * fatal) / total, 2)}%</span>
              </div>
            ))}
            <small>As cinco maiores proporções · Escala de 0 a 30%</small>
          </div>
        );
      })}
    />
  );
}

function Segments() {
  return (
    <div className="segments">
      <h4>Ações por segmento</h4>
      <p>Abra uma linha para ver a ação e a prioridade média.</p>
      {(data.segments as [string, number, string, number][]).map(
        ([name, n, action, score]) => (
          <details key={name} name="segments">
            <summary>
              <span>{name.replace(/^de /, "")}</span>
              <b>{n}</b>
            </summary>
            <p>
              {action} · {br(score, 2)} pontos de prioridade em 100.
            </p>
          </details>
        ),
      )}
      <small>Clientes fictícios · Pesos de 40%, 35% e 25%</small>
    </div>
  );
}

function Sources({
  repo,
  doc,
  label,
}: {
  repo: string;
  doc: string;
  label: string;
}) {
  return (
    <div className="links">
      <a href={repo + "/blob/main/" + doc}>{label}</a>
      <a href={repo}>Código no GitHub</a>
    </div>
  );
}

export function Cases() {
  return (
    <section className="wrap projects" id="projetos">
      <h2>Projetos selecionados</h2>
      <article id="olist">
        <div>
          <p className="tag">E-commerce · Python, SQL e DuckDB</p>
          <h3>Quanto uma junção pode inflar as vendas?</h3>
          <p>
            No histórico público da Olist, somar os itens após cruzá-los com os
            pagamentos acrescentaria <b>R$ 592.465,57</b> ao valor vendido.
            Agrupei as fontes por pedido e reconciliei R$ 13,22 milhões com os
            itens originais.
          </p>
          <p>
            As 72 regras de qualidade verificam a carga antes da exportação. O
            pacote para Power BI inclui consultas M e medidas DAX, ainda sem
            validação nativa no Desktop.
          </p>
          <Sources
            repo={olist}
            doc="docs/granularidade.md"
            label="Ver o experimento"
          />
        </div>
        <div className="demo">
          <Joins />
        </div>
      </article>
      <article id="rodovias">
        <div>
          <p className="tag">Dados públicos · Pandas e Streamlit</p>
          <h3>Onde a proporção de acidentes fatais é maior?</h3>
          <p>
            Em 2025, a PRF registrou <b>9.570 ocorrências em Minas Gerais</b>, o
            maior volume do país. No Maranhão, 236 de 1.262 acidentes tiveram ao
            menos uma morte, a maior proporção entre as UFs.
          </p>
          <p>
            O painel cobre as 27 UFs. Para estimar risco por viagem, também
            precisaríamos do fluxo de veículos. O estudo completo reúne 175.459
            registros de 2024, 2025 e parte de 2026.
          </p>
          <Sources
            repo={prf}
            doc="docs/10_demonstracao.md"
            label="Consultar o método"
          />
        </div>
        <div className="demo">
          <States />
        </div>
      </article>
      <article id="clientes">
        <div>
          <p className="tag">Inteligência de clientes · SQLite e Python</p>
          <h3>Uma oferta ou uma ação de retenção?</h3>
          <p>
            Em uma carteira sintética de <b>1.000 clientes</b>, um mesmo perfil
            pode atender a várias regras. Defini a ordem das decisões em SQL
            para que cada cliente receba uma única recomendação.
          </p>
          <p>
            Unificar os critérios alterou 103 recomendações e preservou as
            pontuações. Os dados simulados permitem testar as regras. O efeito
            em vendas precisaria ser medido com clientes reais.
          </p>
          <Sources
            repo={clients}
            doc="docs/logica_do_score.md"
            label="Conferir as regras"
          />
        </div>
        <div className="demo">
          <Segments />
        </div>
      </article>
    </section>
  );
}

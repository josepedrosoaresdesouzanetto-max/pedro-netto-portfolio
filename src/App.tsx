import "./style.css";
import { ProjectDetails, Skills, Career, Contact } from "./Sections";
const github = "https://github.com/josepedrosoaresdesouzanetto-max";
const linkedin = "https://www.linkedin.com/in/pedro-netto-aaa739297/";
function Arrow() {
  return <span aria-hidden="true">↗</span>;
}
export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Pedro Netto, início">
          PN<span>.</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#competencias">Competências</a>
          <a href="#trajetoria">Trajetória</a>
        </nav>
        <a className="header-cta" href="#contato">
          Vamos conversar <Arrow />
        </a>
      </header>
      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> Analista de Dados Júnior
            </p>
            <h1>
              Pedro<em>Netto.</em>
            </h1>
            <p className="technical">
              SQL | Python | Power BI | ETL | Data Quality
            </p>
            <p className="hero-text">
              Utilizo SQL e Python para transformar dados brutos em modelos
              analíticos, indicadores e visualizações voltados à tomada de
              decisão.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projetos">
                Ver projetos <Arrow />
              </a>
              <a
                className="text-link"
                href="/curriculo-pedro-netto.pdf"
                download
              >
                Baixar currículo <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="social-links">
              <a href={github} target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn <Arrow />
              </a>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Perfil: análise, curiosidade e método. Mais de 1,55 milhão de registros no projeto Olist."
          >
            <div className="data-orbit orbit-one" />
            <div className="data-orbit orbit-two" />
            <div className="data-core">
              <span className="core-kicker">Perfil</span>
              <strong>ANÁLISE</strong>
              <small>curiosidade + método</small>
            </div>
            <div className="floating-card card-top">
              <span className="pulse" /> Disponível para oportunidades
            </div>
            <div className="floating-card card-bottom">
              <strong>1,55 mi+</strong>
              <span>registros no projeto Olist</span>
            </div>
          </div>
        </section>
        <section className="signal-strip" aria-label="Abordagem">
          <div>
            <strong>Dados</strong>
            <span>com contexto</span>
          </div>
          <div>
            <strong>Insights</strong>
            <span>com propósito</span>
          </div>
          <div>
            <strong>Decisões</strong>
            <span>com evidência</span>
          </div>
        </section>
        <section className="about section" id="sobre">
          <div className="section-label">01 / SOBRE</div>
          <div className="about-content">
            <h2 className="lead">
              Uma boa pergunta.
              <br />
              Dados com contexto.
              <br />
              <span>Respostas com evidência.</span>
            </h2>
            <div className="about-grid">
              <p>
                Busco minha primeira oportunidade profissional na área de Dados.
                Desenvolvo projetos pessoais de análise e BI, da preparação das
                fontes à comunicação dos resultados.
              </p>
              <p>
                Minha prática reúne SQL, Python, ETL, qualidade de dados e
                modelagem dimensional. Documento regras, premissas e limitações
                para tornar cada análise verificável.
              </p>
            </div>
          </div>
        </section>
        <section className="projects section" id="projetos">
          <div className="section-heading">
            <div>
              <div className="section-label light">02 / PROJETOS</div>
              <h2>Trabalho em destaque</h2>
            </div>
            <p>Projetos pessoais, código aberto e resultados documentados.</p>
          </div>
          <div className="project-list">
            <article className="project-card">
              <div className="project-number">01</div>
              <div className="project-main">
                <p className="project-label">
                  Engenharia de dados • Business Intelligence
                </p>
                <h3>Olist Analytics Platform</h3>
                <p className="project-description">
                  De fontes fragmentadas de e-commerce a uma camada analítica
                  rastreável, com indicadores reconciliados e preparação para
                  Power BI.
                </p>
                <div className="tag-list">
                  {["Python", "SQL", "DuckDB", "ETL", "Data Quality"].map(
                    (t) => (
                      <span key={t}>{t}</span>
                    ),
                  )}
                </div>
              </div>
              <div className="project-metric">
                <strong>1,55 mi+</strong>
                <span>registros processados</span>
              </div>
            </article>
            <ProjectDetails />
          </div>
        </section>
        <Skills />
        <Career />
        <Contact />
      </main>
      <footer>
        <a className="brand footer-brand" href="#inicio">
          PN<span>.</span>
        </a>
        <p>Pedro Netto • Analista de Dados Júnior</p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </footer>
    </>
  );
}

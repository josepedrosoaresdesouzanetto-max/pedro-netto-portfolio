import "./style.css";
import { SalesChart, Cases, github } from "./Sections";

const linkedin = "https://www.linkedin.com/in/pedro-netto-aaa739297/";
const email = "josepedrosoaresdesouzanetto@gmail.com";

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header id="inicio">
        <div className="wrap nav">
          <a className="brand" href="#inicio" aria-label="Pedro Netto, início">
            <span className="mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Pedro Netto
          </a>
          <nav aria-label="Navegação principal">
            <a href="#projetos">Projetos</a>
            <a href="#trajetoria">Trajetória</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>
      <main id="conteudo">
        <section className="hero">
          <div className="wrap intro">
            <div>
              <p className="tag">Análise de dados e BI</p>
              <h1>
                Pedro Netto<span>.</span>
              </h1>
              <p className="lead">
                Uso SQL e Python para investigar vendas, entregas e
                comportamento de clientes. Meu trabalho começa pela pergunta que
                o indicador precisa responder.
              </p>
              <div className="links">
                <a className="primary" href="#projetos">
                  Explorar projetos
                </a>
                <a href="./curriculo-pedro-netto.pdf" download>
                  Currículo em PDF
                </a>
              </div>
            </div>
            <SalesChart />
          </div>
        </section>
        <Cases />
        <section className="work wrap" id="trajetoria">
          <div>
            <p className="tag">Trajetória</p>
            <h2>Da rotina de atendimento à análise de dados.</h2>
            <p>
              Ao trabalhar com cadastros e históricos de atendimento, aprendi o
              que se perde quando um registro fica incompleto. Hoje levo essa
              experiência para a definição de métricas e os testes de qualidade.
            </p>
          </div>
          <div className="timeline">
            <section>
              <small>Out 2024 — Nov 2025</small>
              <h3>Porto</h3>
              <p>
                Agente de atendimento ao cliente. Acompanhava solicitações no
                CRM e mantinha o histórico de demandas e os cadastros
                atualizados.
              </p>
            </section>
            <section>
              <small>Ago 2023 — Set 2024</small>
              <h3>Datamétrica</h3>
              <p>
                Operador de telemarketing receptivo. Organizava retornos,
                agendamentos e registros para dar continuidade ao atendimento.
              </p>
            </section>
            <section>
              <small>Formação</small>
              <p>Ensino médio completo · CEESU, 2019</p>
            </section>
          </div>
        </section>
      </main>
      <footer id="contato">
        <div className="wrap">
          <p className="tag">Contato</p>
          <h2>Vamos conversar?</h2>
          <p>Busco oportunidades em Análise de Dados e BI.</p>
          <div className="links">
            <a href={"mailto:" + email}>{email}</a>
            <a href={linkedin}>LinkedIn</a>
            <a href={github}>GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}

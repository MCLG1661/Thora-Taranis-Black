import { useEffect, useState } from "react";
import "./App.css";

const reportUrl =
  "https://docs.google.com/document/d/1GnzVb76NM6nQHpcYHlYsfXT2NlYy0EaBM_ipUGGE9hw/edit";

function App() {
  const [en, setEn] = useState(() => {
    try {
      return sessionStorage.getItem("locale") === "en";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "pt-BR";
  }, [en]);
  function toggleLanguage() {
    try {
      sessionStorage.setItem("locale", en ? "pt" : "en");
    } catch {
      /* In-memory preference remains active. */
    }
    setEn(!en);
    setCopyMessage("");
  }
  const initiatives = [
    {
      number: "01",
      title: en ? "Multichannel content" : "Conteúdo multicanal",
      status: en ? "Tested prototype" : "Protótipo testado",
      description: en
        ? "One idea adapted for LinkedIn, Instagram and email with a consistent voice and human review."
        : "Um conteúdo-semente adaptado para LinkedIn, Instagram e e-mail, com identidade verbal e revisão humana.",
      impact: "4,0",
      effort: "1,7",
    },
    {
      number: "02",
      title: en
        ? "Customer service and sales support"
        : "Atendimento e apoio comercial",
      status: en ? "Proposed initiative" : "Iniciativa proposta",
      description: en
        ? "Draft replies based on the catalog and approved sales terms."
        : "Rascunhos de respostas fundamentados no catálogo e nas condições comerciais autorizadas.",
      impact: "4,0",
      effort: "2,7",
    },
    {
      number: "03",
      title: en ? "Order review" : "Conferência de pedidos",
      status: en ? "Proposed initiative" : "Iniciativa proposta",
      description: en
        ? "Extract information from documents and flag missing details before invoicing."
        : "Extração de informações de documentos e identificação de pendências antes do faturamento.",
      impact: "5,0",
      effort: "4,3",
    },
  ];

  const pillars = [
    {
      title: en ? "Evidence-based" : "Científico e embasado",
      description: en
        ? "Use specifications and sources to support claims. Exclude unverified statements."
        : "Especificações e fontes sustentam os argumentos. Alegações sem comprovação ficam fora das publicações.",
    },
    {
      title: en ? "Empathetic and human" : "Empático e humano",
      description: en
        ? "Acknowledge the challenges teams face without exaggerating difficulties or exploiting insecurities."
        : "Reconhecer os desafios das equipes com respeito, sem dramatizar dores ou explorar inseguranças.",
    },
    {
      title: en ? "Refined and professional" : "Sofisticado e premium",
      description: en
        ? "Use clear language and concrete details to help decision makers plan corporate spaces."
        : "Sobriedade, clareza e detalhes concretos para conversar com quem decide sobre espaços corporativos.",
    },
    {
      title: en ? "Clear and accessible" : "Descomplicado e acessível",
      description: en
        ? "Explain technical features in practical terms to support decisions."
        : "Traduzir recursos técnicos em explicações práticas para apoiar a tomada de decisão.",
    },
  ];

  const examples = {
    LinkedIn: en
      ? "How can workstations meet the different needs of hybrid teams?\n\nPlanning an office goes beyond aesthetics. HR and Facilities teams need flexible workstations and furniture suited to daily operations.\n\nConsider adjustments for different users, easy transitions between sitting and standing, and acoustic comfort in open spaces.\n\nWe invite managers and Facilities teams to discuss what their workplace needs.\n\n#OfficeErgonomics #WorkplaceDesign #TaranisBlack"
      : `Como planejar postos de trabalho que atendam às diferentes demandas de equipes em modelo híbrido?

A gestão de espaços corporativos exige avaliar critérios práticos de infraestrutura que vão além da estética. Lideranças de RH e Facilities precisam considerar a flexibilidade dos postos de trabalho e a adequação do mobiliário à rotina operacional.

Entre os critérios de decisão, destacam-se a presença de ajustes dinâmicos que acomodam múltiplos perfis de uso, a facilidade de alternância entre posições sentado e em pé, e o controle do conforto acústico em áreas abertas.

Convidamos gestores e equipes de Facilities para uma conversa sobre as necessidades do seu ambiente de trabalho.

#ErgonomiaCorporativa #GestãoDeEspaços #TaranisBlack`,

    Instagram: en
      ? "SLIDE 1\nChoosing furniture for a hybrid office\nKey criteria for functional workplaces.\n\nSLIDE 2\nShared spaces\nObserve how teams focus and collaborate.\n\nSLIDE 3\nAdjustability\nErgoPro Executive features 4D armrests with adjustable height, depth, width and rotation.\n\nSLIDE 4\nPosture changes\nSmartDesk Pro Dual 160 has four programmable height presets.\n\nSLIDE 5\nAcoustic privacy\nSilence Solo is a single-person call booth with 30 dB sound attenuation according to the exercise catalog.\n\nSLIDE 6\nTeam dynamics\nChoose furniture based on operational needs.\n\nSLIDE 7\nPlanning a project?\nContact our team to discuss solutions for your workplace."
      : `SLIDE 1
Como avaliar o mobiliário no escritório híbrido?
Critérios essenciais para estruturar espaços corporativos funcionais.

SLIDE 2
A gestão do espaço compartilhado
Observe como as equipes utilizam o espaço para focar e colaborar.

SLIDE 3
Ajustes e adaptação de uso
A ErgoPro Executive conta com braços 4D: altura, profundidade, largura e ângulo rotacional.

SLIDE 4
Alternância de posturas na rotina
A SmartDesk Pro Dual 160 dispõe de quatro memórias de altura programáveis.

SLIDE 5
Privacidade acústica em áreas abertas
A Silence Solo é uma cabine individual para chamadas, com atenuação sonora de 30 dB, conforme o catálogo do exercício.

SLIDE 6
Alinhamento à dinâmica da equipe
A escolha do mobiliário deve refletir as necessidades específicas da operação.

SLIDE 7
Vamos conversar sobre o seu projeto?
Fale com nossa equipe para avaliar as soluções adequadas ao seu ambiente de trabalho.`,

    "E-mail": en
      ? "SUBJECT\nHow to evaluate your workspace and office furniture\n\nPREHEADER\nKey considerations for planning your office.\n\nHello,\n\nHybrid work brings new challenges for HR and Facilities teams.\n\nConsider furniture adjustments, posture changes and acoustic comfort in shared spaces. Compare options using each model’s specifications.\n\nReply with your main workplace needs.\n\nBest regards,\nThe Taranis Black team"
      : `ASSUNTO
Critérios para avaliar o ambiente de trabalho e o mobiliário corporativo

PREHEADER
Conheça aspectos para planejar o espaço corporativo da sua empresa.

Olá,

A consolidação do modelo híbrido trouxe novos desafios para as equipes de Recursos Humanos e Facilities na gestão dos espaços de trabalho.

O planejamento considera a facilidade de ajuste dos mobiliários, a alternância de posturas e a gestão do conforto acústico em ambientes integrados. Analisar esses fatores com base nas especificações de cada modelo ajuda a comparar alternativas.

Responda a este e-mail com as principais necessidades do seu espaço.

Atenciosamente,
Equipe Taranis Black`,
  };

  const [channel, setChannel] = useState("LinkedIn");
  const [copyMessage, setCopyMessage] = useState("");

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(examples[channel]);
      setCopyMessage(en ? "Text copied." : "Texto copiado.");
    } catch {
      setCopyMessage(
        en
          ? "Copy failed. Select the text and press Ctrl+C."
          : "Não foi possível copiar automaticamente. Selecione o texto abaixo e use Ctrl + C.",
      );
    }
  }

  return (
    <div className="site">
      <a className="skip-link" href="#conteudo">
        {en ? "Skip to content" : "Ir para o conteúdo"}
      </a>

      <header className="header">
        <a
          className="brand"
          href="#inicio"
          aria-label={en ? "Taranis Black — home" : "Taranis Black — início"}
        >
          <span className="brand-symbol" aria-hidden="true">
            T
          </span>
          <span>
            TARANIS<span className="brand-light"> BLACK</span>
          </span>
        </a>

        <button
          className="locale"
          aria-label="Idioma / Language"
          onClick={toggleLanguage}
        >
          {en ? "EN → PT" : "PT → EN"}
        </button>
        <nav aria-label={en ? "Main navigation" : "Navegação principal"}>
          <a href="#estrategia">{en ? "Strategy" : "Estratégia"}</a>
          <a href="#estudio">{en ? "Content" : "Conteúdo"}</a>
          <a href="#governanca">{en ? "Governance" : "Governança"}</a>
        </nav>

        <a
          className="header-link"
          href={reportUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {en ? "View report ↗" : "Ver relatório ↗"}
        </a>
      </header>

      <main id="conteudo">
        <section className="hero section" id="inicio">
          <div className="hero-content">
            <p className="eyebrow">
              {en
                ? "ONE · AI FOR BUSINESS · ACADEMIC CASE"
                : "ONE · AI FOR BUSINESS · CASE ACADÊMICO"}
            </p>

            <h1>
              THORA
              <br />
              <span>{en ? "One voice." : "Uma voz."}</span>
              <br />
              {en ? "Multiple channels." : "Múltiplos canais."}
            </h1>

            <p className="hero-description">
              {en
                ? "An AI marketing and content assistant for Taranis Black. Adapt one idea for LinkedIn, Instagram and email with a consistent brand voice and human oversight."
                : "Assistente de IA para Marketing e Conteúdo da Taranis Black.\n              Transforme uma ideia em conversas para LinkedIn, Instagram e e-mail,\n              com identidade verbal e supervisão humana."}
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#estudio">
                {en ? "Explore demo" : "Explorar demonstração"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#estrategia">
                {en ? "See the strategy" : "Conhecer a estratégia"}
              </a>
            </div>

            <p className="hero-note">
              {en
                ? "Fictional company. Project by Marcus Corrêa Lopes Guedes."
                : "Empresa fictícia. Projeto desenvolvido por Marcus Corrêa Lopes\n              Guedes."}
            </p>
          </div>

          <aside
            className="hero-panel"
            aria-label={en ? "Project overview" : "Visão geral do projeto"}
          >
            <div className="panel-topline">
              <span>
                {en
                  ? "TRANSFORMATION IN PERSPECTIVE"
                  : "TRANSFORMAÇÃO EM PERSPECTIVA"}
              </span>
              <span className="status-dot" aria-hidden="true" />
            </div>

            <div className="panel-heading">
              <span className="panel-number">01</span>
              <h2>
                {en
                  ? "One strategy. Multiple possibilities."
                  : "Uma base estratégica. Várias possibilidades."}
              </h2>
            </div>

            <div className="process-list">
              <div>
                <span>{en ? "01 / DIAGNOSE" : "01 / DIAGNOSTICAR"}</span>
                <p>
                  {en
                    ? "Identify business bottlenecks."
                    : "Entender os gargalos do negócio."}
                </p>
              </div>
              <div>
                <span>{en ? "02 / PRIORITIZE" : "02 / PRIORIZAR"}</span>
                <p>
                  {en
                    ? "Decide where to start with AI."
                    : "Escolher onde começar com IA."}
                </p>
              </div>
              <div>
                <span>{en ? "03 / EXPERIMENT" : "03 / EXPERIMENTAR"}</span>
                <p>
                  {en
                    ? "Test content with human oversight."
                    : "Testar conteúdo com supervisão humana."}
                </p>
              </div>
            </div>

            <div className="panel-footer">
              <span>
                {en ? "ROUTE ZERO + MARKETING" : "ROTA ZERO + MARKETING"}
              </span>
              <span aria-hidden="true">↗</span>
            </div>
          </aside>
        </section>

        <section
          className="context-strip"
          aria-label={
            en ? "Fictional scenario data" : "Dados do cenário fictício"
          }
        >
          <div>
            <strong>{en ? "BRL 48 million" : "R$ 48 mi"}</strong>
            <span>{en ? "Annual revenue" : "Faturamento anual"}</span>
          </div>
          <div>
            <strong>280</strong>
            <span>{en ? "Employees" : "Colaboradores"}</span>
          </div>
          <div>
            <strong>35%</strong>
            <span>
              {en
                ? "Annual growth over three years"
                : "Crescimento anual por três anos"}
            </span>
          </div>
          <div>
            <strong>{en ? "4 people" : "4 pessoas"}</strong>
            <span>
              {en ? "On the marketing team" : "Na equipe de marketing"}
            </span>
          </div>
        </section>

        <section className="section strategy" id="estrategia">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {en ? "01 / STRATEGY" : "01 / ESTRATÉGIA"}
              </p>
              <h2>
                {en
                  ? "Growth requires operational change."
                  : "Crescer exige transformar a operação."}
              </h2>
            </div>
            <p>
              {en
                ? "Manual processes, fragmented communication and response times over 24 hours led to three opportunities for AI."
                : "Processos manuais, comunicação fragmentada e respostas acima de\n              24 horas orientaram a seleção de três oportunidades de IA."}
            </p>
          </div>

          <div className="initiative-grid">
            {initiatives.map((initiative) => (
              <article className="initiative-card" key={initiative.number}>
                <div className="card-topline">
                  <span>{initiative.number}</span>
                  <span className="tag">{initiative.status}</span>
                </div>
                <h3>{initiative.title}</h3>
                <p>{initiative.description}</p>
                <div className="card-scores">
                  <span>
                    {en ? "Impact" : "Impacto"}{" "}
                    <strong>{initiative.impact}</strong>
                  </span>
                  <span>
                    {en ? "Effort" : "Esforço"}{" "}
                    <strong>{initiative.effort}</strong>
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="section-note">
            {en
              ? "Estimated scores from 1 to 5. The proposed order is content, service and orders. Operational benefits still need to be measured in a pilot."
              : "Pontuações estimadas em escala de 1 a 5. A ordem proposta é conteúdo,\n            atendimento e pedidos. Benefícios operacionais ainda precisam ser\n            medidos em piloto."}
          </p>
        </section>

        <section className="studio-section" id="estudio">
          <div className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {en ? "02 / THORA STUDIO" : "02 / ESTÚDIO THORA"}
                </p>
                <h2>
                  {en
                    ? "THORA. One voice. Multiple channels."
                    : "THORA. Uma voz. Múltiplos canais."}
                </h2>
              </div>
              <p>
                {en
                  ? "Explore one topic across three channels with tailored language and editorial review."
                  : "Explore versões de um mesmo tema para três canais, com\n                linguagem adaptada e revisão editorial."}
              </p>
            </div>

            <div className="studio-layout">
              <aside className="seed-card">
                <span className="tag">
                  {en ? "SOURCE CONTENT" : "CONTEÚDO-SEMENTE"}
                </span>
                <h3>
                  {en
                    ? "The hybrid workplace"
                    : "O ambiente de trabalho híbrido"}
                </h3>
                <p>
                  {en
                    ? "The article covers active ergonomics, posture changes and acoustic comfort in offices."
                    : "O artigo do kit aborda ergonomia ativa, alternância de\n                  posturas e conforto acústico em escritórios."}
                </p>
                <div className="seed-divider" />
                <h4>{en ? "Editorial standard" : "Critério editorial"}</h4>
                <p>
                  {en
                    ? "Adaptations omit unsupported statistics and promises and respect each model’s specifications."
                    : "As adaptações omitem estatísticas e promessas sem comprovação\n                  e respeitam as especificações de cada modelo."}
                </p>
                <p className="section-note">
                  {en
                    ? "Summary of the original topic. Examples based on the Gemini exercise."
                    : "Resumo do tema original. Exemplos preparados a partir do\n                  exercício realizado no Gemini."}
                </p>
              </aside>

              <div className="output-card">
                <div className="output-toolbar">
                  <div
                    className="channel-tabs"
                    aria-label={en ? "Select channel" : "Escolher canal"}
                  >
                    {Object.keys(examples).map((name) => (
                      <button
                        type="button"
                        key={en && name === "E-mail" ? "Email" : name}
                        aria-pressed={channel === name}
                        className={channel === name ? "active" : ""}
                        onClick={() => {
                          setChannel(name);
                          setCopyMessage("");
                        }}
                      >
                        {en && name === "E-mail" ? "Email" : name}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="copy-button"
                    onClick={copyExample}
                  >
                    {en ? "Copy text" : "Copiar texto"}
                  </button>
                </div>

                <p className="demo-label">
                  {en
                    ? "DEMO · SAVED EXAMPLE · NO LIVE GENERATION"
                    : "DEMONSTRAÇÃO · EXEMPLO SALVO · SEM GERAÇÃO AO VIVO"}
                </p>

                <div className="output-text" tabIndex={0} aria-live="polite">
                  {examples[channel]}
                </div>

                <div className="output-footer">
                  <span>
                    {en
                      ? "Human review before publication"
                      : "Revisão humana antes da publicação"}
                  </span>
                  <small>
                    {examples[channel].trim().split(/\s+/).length}{" "}
                    {en ? "words" : "palavras"}
                  </small>
                  <span role="status">{copyMessage}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section voice-section" id="identidade">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {en ? "03 / BRAND VOICE" : "03 / IDENTIDADE VERBAL"}
              </p>
              <h2>
                {en
                  ? "One brand across all channels."
                  : "A mesma marca em todos os canais."}
              </h2>
            </div>
            <p>
              {en
                ? "Four principles guide writing and keep messaging consistent."
                : "Quatro pilares orientam a escrita e ajudam a manter a consistência\n              das mensagens."}
            </p>
          </div>

          <div className="pillar-grid">
            {pillars.map((pillar, index) => (
              <article className="pillar-card" key={pillar.title}>
                <span className="pillar-number">0{index + 1}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section governance-section" id="governanca">
          <div className="governance-intro">
            <p className="eyebrow">
              {en ? "04 / RESPONSIBLE AI" : "04 / IA RESPONSÁVEL"}
            </p>
            <h2>
              {en
                ? "Trust is part of the process."
                : "Confiança faz parte do processo."}
            </h2>
            <p>
              {en
                ? "AI requires accessible references, data protection and accountable decision makers."
                : "O uso de IA exige referências disponíveis, proteção de informações\n              e pessoas responsáveis pelas decisões."}
            </p>
            <a
              className="button button-primary"
              href={reportUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {en ? "View documentation ↗" : "Consultar documentação ↗"}
            </a>
          </div>

          <div className="governance-list">
            <article>
              <span>01</span>
              <div>
                <h3>
                  {en ? "Model-specific accuracy" : "Precisão por modelo"}
                </h3>
                <p>
                  {en
                    ? "Do not generalize warranties or features across a product line."
                    : "Garantias e características não devem ser generalizadas para\n                  toda uma linha de produtos."}
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>
                  {en
                    ? "References before answers"
                    : "Referências antes da resposta"}
                </h3>
                <p>
                  {en
                    ? "In a new conversation the assistant requested the catalog before providing product details."
                    : "No teste em uma nova conversa, o assistente solicitou o\n                  catálogo antes de informar dados do produto."}
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>{en ? "Human oversight" : "Supervisão humana"}</h3>
                <p>
                  {en
                    ? "Authorized people retain approval of content, sales terms and invoicing."
                    : "Aprovação de conteúdo, condições comerciais e faturamento\n                  permanece com pessoas autorizadas."}
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h3>
                  {en ? "Privacy by design" : "Privacidade desde o início"}
                </h3>
                <p>
                  {en
                    ? "Use approved tools and supply only the data each task needs."
                    : "Usar ferramentas aprovadas e limitar os dados fornecidos ao\n                  necessário para cada tarefa."}
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          TARANIS<span className="brand-light"> BLACK</span>
        </div>
        <p>
          {en
            ? "Academic case · ONE — AI for Business"
            : "Case acadêmico · ONE — AI for Business"}
          <br />
          Marcus Corrêa Lopes Guedes
        </p>
        <a href="#inicio">{en ? "Back to top ↑" : "Voltar ao início ↑"}</a>
      </footer>
    </div>
  );
}

export default App;

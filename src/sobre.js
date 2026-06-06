const { useState } = React;

function SobreComponente() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="sobre-page-wrapper">
      <header className="sobre-header">
        <nav className="sobre-nav">
          <div className="sobre-nav-left">
            <a href="../index.html" className="sobre-nav-link">
              HOME
            </a>
            <a href="eventos.html" className="sobre-nav-link">
              EVENTOS
            </a>
            <a href="contato.html" className="sobre-nav-link">
              CONTATO
            </a>

            <div
              className="sobre-dropdown-wrapper"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="sobre-dropbtn">CURSOS</button>
              {dropdownOpen && (
                <div className="sobre-dropdown-content">
                  <a href="ads.html">ADS</a>
                  <a href="engenharia-producao.html">Engenharia de Produção</a>
                  <a href="gestao-ti.html">Gestão de TI</a>
                  <a href="letras.html">Letras</a>
                  <a href="gestao-publica.html">Gestão Pública</a>
                </div>
              )}
            </div>

            <a href="entrar.html" className="sobre-nav-link">
              ENTRAR
            </a>
          </div>

          <div className="sobre-nav-right">
            <a href="sobre.html" className="sobre-nav-link sobre-active">
              SOBRE
            </a>
          </div>
        </nav>

        <div className="sobre-green-stripe">
          <a href="../index.html">
            <img
              src="../img/Logo.jpg"
              alt="Logo IFSP"
              className="sobre-logo-img"
            />
          </a>
        </div>
      </header>

      <main className="sobre-content">
        <p>
          O{" "}
          <strong>
            Instituto Federal de Educação, Ciência e Tecnologia de São Paulo
          </strong>{" "}
          – é uma autarquia federal de ensino.
        </p>
        <p>
          Fundada em 1909, como Escola de Aprendizes Artífices, é reconhecida
          pela sociedade paulista por sua excelência no ensino público gratuito
          de qualidade.
        </p>
        <p>
          Durante sua história, recebeu, também, os nomes de Escola Técnica
          Federal de São Paulo e Centro Federal de Educação Tecnológica de São
          Paulo. Com a transformação em Instituto, em dezembro de 2008, passou a
          ter relevância de universidade, destacando-se pela autonomia.
        </p>
        <p>
          Com a mudança, o Instituto Federal de São Paulo passou a destinar 50%
          das vagas para os cursos técnicos e, no mínimo, 20% das vagas para os
          cursos de licenciatura, sobretudo nas áreas de Ciências e da
          Matemática. Complementarmente, continuará oferecendo cursos de
          formação inicial e continuada, tecnologias, engenharias e
          pós-graduação.
        </p>
        <p>
          Além dos cursos presenciais, o Instituto Federal de São Paulo oferece
          os cursos Técnicos em Administração e em Informática para Internet e,
          a partir de 2012, o superior de Formação de Professores na modalidade
          de Ensino a Distância (EaD).
        </p>
        <p>
          O IFSP é organizado em diversos câmpus e possui mais de 40 mil alunos
          matriculados nas 36 unidades distribuídas pelo estado de São Paulo.;
        </p>
        <p>
          Localizado em{" "}
          <strong>
            Rua Pedro Vicente, 625 - Canindé - São Paulo - SP - Brasil - Cep:
            01109-010
          </strong>
        </p>
      </main>

      <footer className="sobre-footer">
        <div className="sobre-footer-social">
          <a
            href="https://www.facebook.com/ifsppirituba"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="../img/facebook.png"
              alt="Facebook"
              className="sobre-fb-icon"
            />
          </a>
        </div>
        <p className="sobre-footer-text">
          IFSP - Câmpus Pirituba - Av. Mutinga, 951 - Jardim Santo Elias - CEP:
          05110-000 - São Paulo/SP - Contato: (011) 2504-0100
        </p>
      </footer>
    </div>
  );
}

// Injeta o componente React dentro da div da página
const root = ReactDOM.createRoot(document.getElementById("root-sobre"));
root.render(<SobreComponente />);

import Projetos from "./components/Projetos";
import { useState } from "react";
import "./style.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const alternarTema = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-theme");
  };

  const projetos = [
    {
      titulo: "Projeto 1: Site de Portfólio",
      descricao: "Estou desenvolvendo este site de portfólio para mostrar meus projetos, usando HTML, CSS e JavaScript.",
      link: "https://github.com/raquel0330/raquel0330"
    },
    {
      titulo: "Projeto 2: Aplicativo de Tarefas",
      descricao: "Estou criando juntamente com minhas colegas um protótipo navegável para ajudar com horários de ônibus.",
      link: "https://github.com/raquel0330/tarefas"
    },
    {
      titulo: "Projeto 3: Site",
      descricao: "Estou fazendo uma loja virtual.",
      link: "https://github.com/raquel0330/blog"
    }
  ];

  const validarFormulario = (e) => {
    e.preventDefault();

    const nome = e.target.nome.value.trim();
    const email = e.target.email.value.trim();
    const mensagem = e.target.mensagem.value.trim();

    if (!nome || !email || !mensagem) {
      alert("Por favor, preencha todos os campos.");
    } else {
      alert("Mensagem enviada com sucesso!");
      e.target.reset();
    }
  };

  return (
    <>
      <header>
        <h1>Raquel Silva</h1>
        <nav>
          <ul>
            <li><a href="#sobre">Sobre Mim</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
            <button onClick={alternarTema}>
              {darkMode ? "Modo Claro" : "Modo Escuro"}
            </button>
          </ul>
        </nav>
      </header>

      <main>
        <section id="sobre">
          <div className="card-sobre">
            <img src="/perfil.png" alt="Foto de Raquel" />
            <div className="texto">
              <h2>Olá, eu sou a Raquel 👋</h2>
              <p>Desenvolvedora em formação</p>
              <p>Estou cursando Tecnologia em Sistemas para Internet</p>
              <p>Criando soluções para o mundo real 💻</p>
            </div>
          </div>
        </section>

        <Projetos projetos={projetos} />

        <section id="contato">
          <h2>Contato</h2>

          <form onSubmit={validarFormulario}>
            <div className="campo">
              <label>Nome:</label>
              <input type="text" name="nome" required />
            </div>

            <div className="campo">
              <label>E-mail:</label>
              <input type="email" name="email" required />
            </div>

            <div className="campo">
              <label>Mensagem:</label>
              <textarea name="mensagem" required></textarea>
            </div>

            <button type="submit">Enviar Mensagem</button>
          </form>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 desenvolvido por Raquel Silva.</p>
      </footer>
    </>
  );
}

export default App;

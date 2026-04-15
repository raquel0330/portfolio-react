function Projetos({ projetos }) {
return (
    <section id="projetos">
    <h2>Meus Projetos</h2>
    <p>Aqui estão alguns dos meus projetos:</p>

    <div className="projetos-container">
        {projetos.map((projeto, index) => (
        <article className="card-projeto" key={index}>
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank">Ver Projeto</a>
        </article>
        ))}
    </div>
    </section>
);
}

export default Projetos;
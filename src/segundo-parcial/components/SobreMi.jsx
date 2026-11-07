function SobreMi() {
  const bloques = [
    {
      titulo: "Descripción",
      icono: "bi-person-lines-fill",
      color: "primary",
      texto:
        "Estudiante de Ingeniería de Sistemas, responsable y autodidacta, con interés en el desarrollo de aplicaciones web modernas y orientadas al usuario.",
    },
    {
      titulo: "Objetivos laborales",
      icono: "bi-bullseye",
      color: "success",
      texto:
        "Vincularme a un equipo de desarrollo donde pueda crecer profesionalmente, aportar soluciones y fortalecer mis habilidades en Front-End.",
    },
    {
      titulo: "Intereses",
      icono: "bi-lightbulb-fill",
      color: "warning",
      texto:
        "Desarrollo web, diseño de interfaces, bases de datos, nuevas tecnologías y aprendizaje continuo.",
    },
    {
      titulo: "Fortalezas",
      icono: "bi-award-fill",
      color: "danger",
      texto:
        "Trabajo en equipo, disciplina, capacidad de aprendizaje rápido y resolución de problemas.",
    },
  ];

  return (
    <section id="sobre-mi" className="py-5 bg-white" style={{ scrollMarginTop: "70px" }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Sobre mí</h2>
          <div className="mx-auto bg-primary" style={{ width: "60px", height: "4px" }}></div>
        </div>
        <div className="row g-4">
          {bloques.map((b) => (
            <div className="col-12 col-md-6 col-xl-3" key={b.titulo}>
              <div className={`card h-100 border-0 border-top border-4 border-${b.color} shadow-sm`}>
                <div className="card-body">
                  <i className={`bi ${b.icono} text-${b.color} fs-2`}></i>
                  <h5 className="card-title mt-3">{b.titulo}</h5>
                  <p className="card-text text-muted">{b.texto}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SobreMi;
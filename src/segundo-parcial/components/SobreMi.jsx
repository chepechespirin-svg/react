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
    <section id="sobre-mi" className="py-5 bg-white">
      <div className="container py-lg-4">
        <div className="text-center mb-5">
          <span className="section-eyebrow">Conóceme</span>
          <h2 className="fw-bold mb-0">Sobre mí</h2>
          <div className="section-bar"></div>
          <p className="text-muted mt-3 mx-auto" style={{ maxWidth: "640px" }}>
            Un poco sobre quién soy, qué busco y qué me motiva como futuro ingeniero de sistemas.
          </p>
        </div>

        <div className="row g-4">
          {bloques.map((b) => (
            <div className="col-12 col-md-6 col-xl-3" key={b.titulo}>
              <div className="card h-100 border-0 shadow-sm rounded-4 card-hover">
                <div className="card-body p-4">
                  <div className={`icon-circle bg-${b.color}-subtle text-${b.color}`}>
                    <i className={`bi ${b.icono}`}></i>
                  </div>
                  <h5 className="fw-semibold mt-3">{b.titulo}</h5>
                  <p className="text-muted mb-0">{b.texto}</p>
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
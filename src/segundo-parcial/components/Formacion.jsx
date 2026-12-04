function Formacion() {
  const estudios = [
    {
      titulo: "Ingeniería de Sistemas",
      lugar: "Universidad Francisco de Paula Santander Ocaña",
      anio: "2025 – Actualidad",
      tipo: "Pregrado",
      color: "primary",
      icono: "bi-mortarboard-fill",
    },
    {
      titulo: "Bachiller Académico",
      lugar: "Institución Educativa San José",
      anio: "2019 – 2024",
      tipo: "Bachillerato",
      color: "success",
      icono: "bi-journal-bookmark-fill",
    },
    {
      titulo: "Curso de React y Bootstrap",
      lugar: "Universidad Francisco de Paula Santander Ocaña",
      anio: "2026",
      tipo: "Curso",
      color: "warning",
      icono: "bi-patch-check-fill",
    },
    {
      titulo: "Curso de Bases de Datos",
      lugar: "Plataforma en línea",
      anio: "2025",
      tipo: "Curso",
      color: "danger",
      icono: "bi-database-fill",
    },
  ];

  return (
    <section id="formacion" className="py-5 bg-light">
      <div className="container py-lg-4">
        <div className="text-center mb-5">
          <span className="section-eyebrow">Mi preparación</span>
          <h2 className="fw-bold mb-0">Formación académica</h2>
          <div className="section-bar"></div>
          <p className="text-muted mt-3 mx-auto" style={{ maxWidth: "640px" }}>
            Estudios y cursos que han construido mi base como desarrollador.
          </p>
        </div>

        <div className="row g-4">
          {estudios.map((e) => (
            <div className="col-12 col-md-6" key={e.titulo}>
              <div className="card h-100 border-0 shadow-sm rounded-4 card-hover">
                <div className="card-body p-4 d-flex align-items-start gap-3">
                  <div className={`icon-circle flex-shrink-0 bg-${e.color}-subtle text-${e.color}`}>
                    <i className={`bi ${e.icono}`}></i>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                      <h5 className="fw-semibold mb-0">{e.titulo}</h5>
                      <span className={`badge rounded-pill bg-${e.color}-subtle text-${e.color}-emphasis`}>
                        {e.tipo}
                      </span>
                    </div>
                    <p className="text-muted mb-2">
                      <i className="bi bi-building me-1"></i>{e.lugar}
                    </p>
                    <small className="text-secondary fw-medium">
                      <i className="bi bi-calendar3 me-1"></i>{e.anio}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Formacion;
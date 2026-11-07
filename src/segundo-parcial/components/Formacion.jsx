function Formacion() {
  const estudios = [
    {
      titulo: "Ingeniería de Sistemas",
      lugar: "Universidad Francisco de Paula Santander Ocaña",
      anio: "2025 – Actualidad",
      color: "primary",
      icono: "bi-mortarboard-fill",
    },
    {
      titulo: "Bachiller Académico",
      lugar: "Institucion educativa San Jose",
      anio: "2019 – 2024",
      color: "success",
      icono: "bi-journal-bookmark-fill",
    },
    {
      titulo: "Curso de React y Bootstrap",
      lugar: "Universidad Francisco de Paula Santander Ocaña",
      anio: "2026",
      color: "warning",
      icono: "bi-patch-check-fill",
    },
    {
      titulo: "Curso de Bases de Datos",
      lugar: "Plataforma en línea",
      anio: "2025",
      color: "danger",
      icono: "bi-database-fill",
    },
  ];

  return (
    <section id="formacion" className="py-5 bg-light" style={{ scrollMarginTop: "70px" }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Formación académica</h2>
          <div className="mx-auto bg-primary" style={{ width: "60px", height: "4px" }}></div>
        </div>
        <div className="row g-4">
          {estudios.map((e) => (
            <div className="col-12 col-md-6" key={e.titulo}>
              <div className={`card h-100 border-0 border-start border-4 border-${e.color} shadow-sm`}>
                <div className="card-body d-flex align-items-start gap-3">
                  <i className={`bi ${e.icono} text-${e.color} fs-1`}></i>
                  <div>
                    <h5 className="card-title mb-1">{e.titulo}</h5>
                    <p className="text-muted mb-2">{e.lugar}</p>
                    <span className={`badge bg-${e.color} ${e.color === "warning" ? "text-dark" : ""}`}>
                      <i className="bi bi-calendar3 me-1"></i>{e.anio}
                    </span>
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
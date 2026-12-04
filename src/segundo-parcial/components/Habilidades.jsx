function Habilidades() {
  const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
  const tecnicas = [
    { nombre: "React", nivel: 75, color: "primary", img: `${base}/react/react-original.svg` },
    { nombre: "JavaScript", nivel: 70, color: "warning", img: `${base}/javascript/javascript-original.svg` },
    { nombre: "Bootstrap", nivel: 85, color: "success", img: `${base}/bootstrap/bootstrap-original.svg` },
    { nombre: "Git y GitHub", nivel: 65, color: "danger", img: `${base}/git/git-original.svg` },
  ];
  const blandas = [
    { nombre: "Trabajo en equipo", color: "success", icono: "bi-people-fill" },
    { nombre: "Comunicación", color: "primary", icono: "bi-chat-dots-fill" },
    { nombre: "Responsabilidad", color: "warning", icono: "bi-check2-circle" },
    { nombre: "Adaptabilidad", color: "danger", icono: "bi-arrow-repeat" },
    { nombre: "Resolución de problemas", color: "info", icono: "bi-puzzle-fill" },
  ];

  return (
    <section id="habilidades" className="py-5 bg-white">
      <div className="container py-lg-4">
        <div className="text-center mb-5">
          <span className="section-eyebrow">Lo que sé hacer</span>
          <h2 className="fw-bold mb-0">Habilidades</h2>
          <div className="section-bar"></div>
          <p className="text-muted mt-3 mx-auto" style={{ maxWidth: "640px" }}>
            Tecnologías con las que trabajo y cualidades que aporto a un equipo.
          </p>
        </div>

        <div className="row g-4">
          {/* Habilidades técnicas */}
          <div className="col-12 col-lg-7">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="icon-circle bg-primary-subtle text-primary">
                    <i className="bi bi-code-slash"></i>
                  </div>
                  <h4 className="fw-semibold mb-0">Técnicas</h4>
                </div>

                {tecnicas.map((h) => (
                  <div className="mb-4" key={h.nombre}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-medium d-flex align-items-center">
                        <img src={h.img} alt={h.nombre} width="26" height="26" className="me-2" />
                        {h.nombre}
                      </span>
                      <span className={`badge rounded-pill bg-${h.color}-subtle text-${h.color}-emphasis`}>
                        {h.nivel}%
                      </span>
                    </div>
                    <div className="progress rounded-pill" style={{ height: "8px" }}>
                      <div
                        className={`progress-bar rounded-pill bg-${h.color}`}
                        role="progressbar"
                        style={{ width: `${h.nivel}%` }}
                        aria-valuenow={h.nivel}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Habilidades blandas */}
          <div className="col-12 col-lg-5">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="icon-circle bg-success-subtle text-success">
                    <i className="bi bi-heart-pulse-fill"></i>
                  </div>
                  <h4 className="fw-semibold mb-0">Blandas</h4>
                </div>

                <ul className="list-unstyled mb-0">
                  {blandas.map((h) => (
                    <li
                      key={h.nombre}
                      className={`d-flex align-items-center gap-3 p-3 mb-2 rounded-3 bg-${h.color}-subtle`}
                    >
                      <i className={`bi ${h.icono} text-${h.color} fs-5`}></i>
                      <span className={`fw-medium text-${h.color}-emphasis`}>{h.nombre}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Habilidades;
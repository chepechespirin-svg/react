function Habilidades() {
  const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
  const tecnicas = [
    { nombre: "React", nivel: 75, color: "primary", img: `${base}/react/react-original.svg` },
    { nombre: "JavaScript", nivel: 70, color: "warning", img: `${base}/javascript/javascript-original.svg` },
    { nombre: "Bootstrap", nivel: 85, color: "success", img: `${base}/bootstrap/bootstrap-original.svg` },
    { nombre: "Git y GitHub", nivel: 65, color: "danger", img: `${base}/git/git-original.svg` },
  ];
  const blandas = [
    { nombre: "Trabajo en equipo", color: "success" },
    { nombre: "Comunicación", color: "primary" },
    { nombre: "Responsabilidad", color: "warning" },
    { nombre: "Adaptabilidad", color: "danger" },
    { nombre: "Resolución de problemas", color: "primary" },
  ];

  return (
    <section id="habilidades" className="py-5 bg-white" style={{ scrollMarginTop: "70px" }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Habilidades</h2>
          <div className="mx-auto bg-primary" style={{ width: "60px", height: "4px" }}></div>
        </div>
        <div className="row g-5">
          <div className="col-12 col-lg-7">
            <h4 className="mb-4"><i className="bi bi-code-slash text-primary me-2"></i>Técnicas</h4>
            {tecnicas.map((h) => (
              <div className="mb-4" key={h.nombre}>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="fw-semibold">
                    <img src={h.img} alt={h.nombre} width="24" height="24" className="me-2" />
                    {h.nombre}
                  </span>
                  <span className="text-muted">{h.nivel}%</span>
                </div>
                <div className="progress" style={{ height: "10px" }}>
                  <div
                    className={`progress-bar bg-${h.color}`}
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

          <div className="col-12 col-lg-5">
            <h4 className="mb-4"><i className="bi bi-people-fill text-success me-2"></i>Blandas</h4>
            <div className="d-flex flex-wrap gap-2">
              {blandas.map((h) => (
                <span
                  key={h.nombre}
                  className={`badge rounded-pill bg-${h.color} ${h.color === "warning" ? "text-dark" : ""} fs-6 fw-normal px-3 py-2`}
                >
                  {h.nombre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Habilidades;
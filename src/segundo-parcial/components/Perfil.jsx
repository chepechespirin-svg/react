import foto from "../assets/foto.jpg";

function Perfil() {
  return (
    <section
      id="perfil"
      className="text-white"
      style={{
        background: "linear-gradient(135deg, #0d1b2a 0%, #1b3a5c 60%, #0d6efd 150%)",
        scrollMarginTop: "70px",
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center g-5 py-lg-4">
          <div className="col-12 col-lg-4 text-center">
            <img
              src={foto}
              alt="Foto de perfil de Luis Beleño"
              className="img-fluid rounded-circle border border-4 border-primary shadow-lg"
              style={{ width: "260px", height: "260px", objectFit: "cover" }}
            />
          </div>

          <div className="col-12 col-lg-8 text-center text-lg-start">
            <span className="badge bg-success mb-3 px-3 py-2">
              <i className="bi bi-circle-fill me-2" style={{ fontSize: "0.5rem" }}></i>
              Disponible para prácticas y proyectos
            </span>
            <h1 className="display-4 fw-bold mb-1">Luis Eduardo Beleño Hoyos</h1>
            <h2 className="h4 text-info fw-normal mb-3">
              Estudiante de Ingeniería de Sistemas · Desarrollador Front-End
            </h2>
            <p className="lead text-light opacity-75">
              Apasionado por crear interfaces limpias y funcionales con React y Bootstrap.
              Me gusta aprender nuevas tecnologías y trabajar en equipo.
            </p>

            <div className="row g-3 my-3 text-start">
              <div className="col-12 col-md-4">
                <i className="bi bi-geo-alt-fill text-danger me-2"></i>Ocaña, Norte de Santander
              </div>
              <div className="col-12 col-md-5">
                <i className="bi bi-envelope-fill text-warning me-2"></i>chepechespirin@gmail.com
              </div>
              <div className="col-12 col-md-3">
                <i className="bi bi-mortarboard-fill text-success me-2"></i>UFPS Ocaña
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
              <a href="mailto:correo@ejemplo.com" className="btn btn-primary btn-lg px-4">
                <i className="bi bi-send me-2"></i>Contáctame
              </a>
              <a href="#formacion" className="btn btn-outline-light btn-lg px-4">
                Ver formación
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Perfil;
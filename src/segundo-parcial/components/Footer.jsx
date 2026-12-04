function Footer() {
  const enlaces = [
    { texto: "Perfil", href: "#perfil" },
    { texto: "Sobre mí", href: "#sobre-mi" },
    { texto: "Formación", href: "#formacion" },
    { texto: "Habilidades", href: "#habilidades" },
    { texto: "Contacto", href: "#contacto" },
  ];

  return (
    <footer className="text-white pt-5 pb-4" style={{ backgroundColor: "#0d1b2a" }}>
      <div className="container">
        <div className="row g-4 align-items-start">
          {/* Nombre y descripción */}
          <div className="col-12 col-md-5 text-center text-md-start">
            <h5 className="fw-bold mb-2">
              <i className="bi bi-code-slash text-primary me-2"></i>Luis Beleño
            </h5>
            <p className="text-white-50 mb-0">
              Estudiante de Ingeniería de Sistemas y desarrollador Front-End en formación.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="col-12 col-md-4 text-center text-md-start">
            <h6 className="text-uppercase fw-semibold small text-white-50 mb-3">Secciones</h6>
            <ul className="list-unstyled d-flex flex-wrap justify-content-center justify-content-md-start gap-3 mb-0">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className="link-light link-opacity-75 link-opacity-100-hover text-decoration-none">
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes */}
          <div className="col-12 col-md-3 text-center text-md-end">
            <h6 className="text-uppercase fw-semibold small text-white-50 mb-3">Encuéntrame</h6>
            <div className="d-flex gap-2 justify-content-center justify-content-md-end">
              <a
                href="https://github.com/TU_USUARIO"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light rounded-circle"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="mailto:chepechespirin@gmail.com"
                className="btn btn-outline-light rounded-circle"
                aria-label="Correo"
              >
                <i className="bi bi-envelope-fill"></i>
              </a>
              <a href="#perfil" className="btn btn-primary rounded-circle" aria-label="Volver arriba">
                <i className="bi bi-arrow-up"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <p className="text-center text-white-50 small mb-0">
          © {new Date().getFullYear()} Luis Eduardo Beleño Hoyos · Hecho con React y Bootstrap
        </p>
      </div>
    </footer>
  );
}

export default Footer;
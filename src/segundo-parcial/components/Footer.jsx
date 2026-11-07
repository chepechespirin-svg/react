function Footer() {
  return (
    <footer className="bg-dark text-white py-4 border-top border-primary border-4">
      <div className="container">
        <div className="row align-items-center g-3 text-center text-md-start">
          <div className="col-12 col-md-6">
            <p className="mb-0 fw-semibold">Luis Eduardo Beleño Hoyos</p>
            <small className="text-secondary">
              © {new Date().getFullYear()} · Hoja de vida desarrollada con React y Bootstrap
            </small>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <a href="https://github.com/" className="text-white fs-4 me-3" aria-label="GitHub">
              <i className="bi bi-github"></i>
            </a>
            <a href="https://www.linkedin.com/" className="text-primary fs-4 me-3" aria-label="LinkedIn">
              <i className="bi bi-linkedin"></i>
            </a>
            <a href="mailto:correo@ejemplo.com" className="text-danger fs-4" aria-label="Correo">
              <i className="bi bi-envelope-fill"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
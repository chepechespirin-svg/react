import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'


const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const estadoInicial = { nombre: '', correo: '', mensaje: '' }

function Contacto() {
  const formRef = useRef(null)
  const [datos, setDatos] = useState(estadoInicial)
  const [enviando, setEnviando] = useState(false)
  const [alerta, setAlerta] = useState(null) // { tipo: 'success' | 'danger', texto: '' }

  const manejarCambio = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  const validar = () => {
    if (!datos.nombre.trim() || !datos.correo.trim() || !datos.mensaje.trim()) {
      return 'Por favor completa todos los campos.'
    }
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)
    if (!correoValido) return 'Escribe un correo electrónico válido.'
    return null
  }

  const enviarFormulario = async (e) => {
    e.preventDefault()
    setAlerta(null)

    const error = validar()
    if (error) {
      setAlerta({ tipo: 'danger', texto: error })
      return
    }

    setEnviando(true)
    try {
      // Los nombres (name, email, message) deben coincidir con {{name}}, {{email}} y {{message}} de la plantilla
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: datos.nombre,
          email: datos.correo,
          message: datos.mensaje,
        },
        { publicKey: PUBLIC_KEY }
      )
      setAlerta({ tipo: 'success', texto: '¡Mensaje enviado! Te responderé lo antes posible.' })
      setDatos(estadoInicial)
      formRef.current?.reset()
    } catch (err) {
      console.error('Error EmailJS:', err)
      setAlerta({ tipo: 'danger', texto: 'No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.' })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section id="contacto" className="py-5">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="fw-bold">
            <i className="bi bi-envelope-paper me-2"></i>Contacto
          </h2>
          <p className="text-secondary">¿Tienes una propuesta o pregunta? Escríbeme.</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                {alerta && (
                  <div className={`alert alert-${alerta.tipo} d-flex align-items-center`} role="alert">
                    <i
                      className={`bi ${alerta.tipo === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}
                    ></i>
                    {alerta.texto}
                  </div>
                )}

                <form ref={formRef} onSubmit={enviarFormulario} noValidate>
                  <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre</label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      className="form-control"
                      placeholder="Tu nombre"
                      value={datos.nombre}
                      onChange={manejarCambio}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="correo" className="form-label">Correo electrónico</label>
                    <input
                      type="email"
                      id="correo"
                      name="correo"
                      className="form-control"
                      placeholder="tucorreo@ejemplo.com"
                      value={datos.correo}
                      onChange={manejarCambio}
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="mensaje" className="form-label">Mensaje</label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows="5"
                      className="form-control"
                      placeholder="Escribe tu mensaje..."
                      value={datos.mensaje}
                      onChange={manejarCambio}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
                    {enviando ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send me-2"></i>Enviar mensaje
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacto
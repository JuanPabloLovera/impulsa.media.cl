import React from 'react'
import logo from './assets/logo.png'

const serviceGroups = [
  {
    title: 'Captación de clientes',
    items: ['Google Ads', 'SEO', 'SEO local', 'Meta Ads', 'Generación de leads', 'Funnels de venta'],
  },
  {
    title: 'Presencia digital',
    items: ['Creación de sitio web', 'Landing pages', 'Diseño UX/UI', 'Branding', 'Gestión de redes sociales', 'Creación de contenido'],
  },
  {
    title: 'Google Perfil',
    items: ['Creación y optimización', 'Publicaciones', 'Gestión de fotos', 'Respuestas a preguntas', 'Activación de llamadas', 'Activación de WhatsApp'],
  },
  {
    title: 'Reputación online',
    items: ['Generación de reseñas', 'Gestión de reseñas', 'Respuesta automática a reseñas', 'Monitoreo de reputación', 'Estrategias de confianza'],
  },
  {
    title: 'Automatización y WhatsApp',
    items: ['Chatbots para WhatsApp y web', 'Respuestas automáticas', 'Flujos de atención', 'Automatización de ventas', 'Seguimiento automático', 'Agendamiento automático', 'Catálogo de productos'],
  },
  {
    title: 'CRM, datos e integraciones',
    items: ['Implementación CRM', 'Gestión de contactos', 'Seguimiento de leads', 'Embudos de ventas', 'Métricas y conversiones', 'Reportes y análisis', 'APIs e integraciones', 'Personalización avanzada', 'Contratos legales para servicios'],
  },
]

const highlights = [
  'Más visibilidad en Google',
  'Respuesta rápida por WhatsApp',
  'Más confianza con reseñas',
  'Automatización comercial',
  'Contratos legales cuando aplica',
  'Implementación simple y escalable',
]

const contact = {
  whatsappText: 'Quiero información sobre Impulsa Media Chile',
  whatsappLabel: '+56 9 6591 5413',
  email: 'impulsa.media.com@gmail.com',
  website: 'impulsa-media-cl.vercel.app',
}

export default function App() {
  const whatsappHref = `https://wa.me/56965915413?text=${encodeURIComponent(contact.whatsappText)}`

  return (
    <div className="page">
      <header className="hero">
        <div className="hero__top">
          <img src={logo} alt="Logo Impulsa Media Chile" className="hero__logo" />
        </div>

        <div className="hero__content">
          <div className="eyebrow">Impulsa Media Chile</div>
          <h1>Haz que tu negocio sea visible, confiable y fácil de contactar.</h1>
          <p className="hero__lead">
            Te ayudamos a aparecer en Google, responder clientes por WhatsApp, ordenar tus canales
            comerciales y construir una reputación que vende.
          </p>

          <div className="hero__actions">
            <a className="button button--primary" href={whatsappHref} target="_blank" rel="noreferrer">
              Hablar por WhatsApp
            </a>
            <a className="button button--secondary" href={`mailto:${contact.email}`}>
              Escribir por correo
            </a>
          </div>

          <div className="highlights">
            {highlights.map((item) => (
              <div key={item} className="chip">
                {item}
              </div>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="section section--soft">
          <div className="section__header">
            <div className="eyebrow">Propuesta de valor</div>
            <h2>Soluciones digitales, automatización y reputación para negocios.</h2>
            <p>
              Integramos captación, presencia digital, atención por WhatsApp, reputación online,
              seguimiento comercial e implementación formal para que tu operación se vea más clara,
              más profesional y más preparada para vender.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section__header">
            <div className="eyebrow">Servicios completos</div>
            <h2>Todo lo que necesitas para captar, atender y convertir mejor.</h2>
            <p>
              Una sola base para mostrar lo que Impulsa Media puede implementar según el tipo de
              negocio y el nivel de madurez comercial.
            </p>
          </div>

          <div className="grid">
            {serviceGroups.map((group) => (
              <article key={group.title} className="card">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--soft">
          <div className="section__header">
            <div className="eyebrow">Cómo trabajamos</div>
            <h2>Primero lo ves funcionando, después decides.</h2>
            <p>
              Podemos partir con una activación inicial sin compromiso para mostrar cómo se vería en
              tu negocio real. También podemos incorporar contratos legales para dar más formalidad
              y respaldo a tu operación comercial.
            </p>
          </div>

          <div className="steps">
            <div className="step">
              <span>1</span>
              <h3>Te encuentran</h3>
              <p>Mejoramos tu presencia para que aparezcas cuando un cliente busque tu servicio.</p>
            </div>
            <div className="step">
              <span>2</span>
              <h3>Te escriben</h3>
              <p>Activamos canales claros para contacto rápido por WhatsApp y otros medios.</p>
            </div>
            <div className="step">
              <span>3</span>
              <h3>Confían y avanzan</h3>
              <p>Ordenamos la atención, fortalecemos la reputación y formalizamos el proceso.</p>
            </div>
          </div>
        </section>

        <section className="section section--cta">
          <div className="cta">
            <div>
              <div className="eyebrow">Contacto</div>
              <h2>Impulsa Media Chile</h2>
              <p>
                Atención, automatización, reputación y soluciones digitales para negocios que
                quieren verse más serios y vender mejor.
              </p>
            </div>

            <div className="contact">
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp: {contact.whatsappLabel}
              </a>
              <a href={`mailto:${contact.email}`}>Email: {contact.email}</a>
              <a href="https://impulsa-media-cl.vercel.app/" target="_blank" rel="noreferrer">
                Web actual: {contact.website}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

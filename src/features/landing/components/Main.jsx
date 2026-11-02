import React from 'react'

// Paleta inspirada en la referencia: crema, arena y terracota suave
const colors = {
  cream: '#f7f3ec',
  sand: '#ece3d6',
  terracotta: '#c98f7d',
  ink: '#2b2622',
  muted: '#7a6f66',
}

const serif = { fontFamily: "Georgia, 'Times New Roman', serif", color: colors.ink }

// Altura de las fotos de producto en px (súbela o bájala a tu gusto)
const IMAGE_HEIGHT = 180

const categories = ['Todos']

const products = [
  { id: 1, name: 'Limpiador hidratante', note: 'Limpieza suave a diario', price: '$28.000', tag: 'Más vendido', image: '/Skincare1.png' },
  { id: 2, name: 'Sérum radiance', note: 'Ilumina + renueva', price: '$62.000', image: '/Skincare2.png' },
  { id: 3, name: 'Crema aterciopelada', note: 'Hidrata + suaviza', price: '$48.000', image: '/Skincare4.png' },
  { id: 4, name: 'Protector solar SPF 30', note: 'Protección de amplio espectro', price: '$32.000', tag: 'Nuevo', image: 'Skincare3.png' },
  { id: 5, name: 'Bruma hidratante', note: 'Calma + refresca', price: '$28.000', image: 'Skincare5.png' },
  { id: 6, name: 'Mascarilla de arcilla', note: 'Purifica + equilibra', price: '$36.000', image: 'Skincare6.png' },
  { id: 7, name: 'Aceite facial nutritivo', note: 'Nutre + da luminosidad', price: '$58.000', image: 'Skincare7.png'},
  { id: 8, name: 'Crema de contorno de ojos', note: 'Ilumina + reduce ojeras', price: '$38.000', image: 'Skincare8.png' },
  { id: 9, name: 'Tónico equilibrante', note: 'Refina poros + equilibra', price: '$34.000', image: 'Skincare9.png' },
  { id: 10, name: 'Sérum de vitamina C', note: 'Luminosidad + antioxidante', price: '$68.000', tag: 'Nuevo', image: 'Skincare10.png' },
  { id: 11, name: 'Sérum de ácido hialurónico', note: 'Hidratación profunda', price: '$54.000', image: 'Skincare11.png' },
  { id: 12, name: 'Gel limpiador espumoso', note: 'Limpia sin resecar', price: '$30.000', image: 'skincare12.png' },
  { id: 13, name: 'Crema de noche reparadora', note: 'Repara + nutre mientras duermes', price: '$64.000', tag: 'Más vendido', image: 'skincare13.png' },
  { id: 14, name: 'Exfoliante suave', note: 'Renueva + alisa la textura', price: '$42.000', image: 'skincare14.png' },
  { id: 15, name: 'Protector solar SPF 50', note: 'Alta protección + acabado ligero', price: '$39.000', image: 'skincare15.png' },
  { id: 16, name: 'Bálsamo labial reparador', note: 'Suaviza + protege', price: '$18.000', image: 'skincare16.png' },
]

const services = [
  {
    id: 1,
    title: 'Asesoría de piel',
    description: 'Analizamos tu tipo de piel y tus necesidades para recomendarte lo que de verdad te sirve.',
  },
  {
    id: 2,
    title: 'Rutinas personalizadas',
    description: 'Un paso a paso sencillo para la mañana y la noche, adaptado a tu día a día.',
  },
  {
    id: 3,
    title: 'Ingredientes claros',
    description: 'Fórmulas simples y efectivas, con ingredientes pensados para el brillo natural de tu piel.',
  },
]

export const Main = () => {
  return (
    <main style={{ backgroundColor: colors.cream }}>
      {/* Hero */}
      <section style={{ backgroundColor: colors.sand }}>
        <div className="container py-5">
          <div className="row align-items-center py-4">
            <div className="col-12 col-md-7">
              <h1 className="display-3 mb-3" style={serif}>Skincare</h1>
              <p className="fs-5 mb-4" style={{muted: '#5f554d', maxWidth: 480 }}>
                Fórmulas limpias y efectivas, creadas con ingredientes
                intencionales para realzar el brillo natural de tu piel.
              </p>
              <a
                href="#productos"
                className="btn btn-lg rounded-pill px-4 text-white"
                style={{ backgroundColor: colors.terracotta, borderColor: colors.terracotta }}
              >
                Ver productos
              </a>
            </div>
            <div className="col-12 col-md-5 d-none d-md-block">
              <div
                className="rounded-4"
                style={{ height: 220, background: `linear-gradient(135deg, ${colors.cream}, ${colors.terracotta}55)` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="container py-5">
        <div className="d-flex flex-wrap gap-2 mb-4">
          {categories.map((cat, i) => (
            <button
              key={cat}
              type="button"
              className="btn btn-sm rounded-pill px-3"
              style={
                i === 0
                  ? { backgroundColor: colors.terracotta, borderColor: colors.terracotta, color: colors.ink }
                  : { borderColor: colors.sand, color: colors.muted, backgroundColor: '#fff' }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {products.map(({ id, name, note, price, tag, image }) => (
            <div key={id} className="col-6 col-md-4 col-lg-3">
              <article className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="position-relative" style={{ height: IMAGE_HEIGHT, backgroundColor: colors.sand }}>
                  {image ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${image.replace(/^\//, '')}`}
                      alt={name}
                      className="w-100 h-100 object-fit-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                    />
                  ) : (
                    <div />
                  )}
                  {tag && (
                    <span
                      className="badge position-absolute top-0 start-0 m-2 rounded-pill text-white"
                      style={{ backgroundColor: colors.terracotta, width: 'fit-content', height: 'fit-content' }}
                    >
                      {tag}
                    </span>
                  )}
                </div>
                <div className="card-body">
                  <h2 className="h6 mb-1" style={serif}>{name}</h2>
                  <p className="small mb-2" style={{ muted: '#5f554d'}}>{note}</p>
                  <p className="fw-bold mb-0" style={{ color: colors.ink }}>{price}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section style={{ backgroundColor: colors.sand }}>
        <div className="container py-5">
          <h2 className="text-center mb-5" style={serif}>Lo que ofrecemos</h2>
          <div className="row g-4">
            {services.map(({ id, title, description }) => (
              <div key={id} className="col-12 col-md-4">
                <article className="card h-100 border-0 rounded-4 p-2" style={{ backgroundColor: colors.cream }}>
                  <div className="card-body">
                    <div
                      className="rounded-circle mb-3"
                      style={{ width: 12, height: 12, backgroundColor: colors.terracotta }}
                    />
                    <h3 className="h5 mb-2" style={serif}>{title}</h3>
                    <p className="mb-0" style={{muted: '#5f554d' }}>{description}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container py-5">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-md-8 col-lg-6">
            <h2 className="mb-2" style={serif}>Mantente al día</h2>
            <p className="mb-4" style={{muted: '#5f554d'}}>
              Recibe 10% de descuento en tu primera compra y entérate primero de las novedades.
            </p>
            <form className="input-group input-group-lg" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                className="form-control rounded-start-pill border-0"
                placeholder="Tu correo electrónico"
                aria-label="Correo electrónico"
              />
              <button
                type="submit"
                className="btn rounded-end-pill px-4 text-white"
                style={{ backgroundColor: colors.terracotta, borderColor: colors.terracotta }}
              >
                Suscribirme
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
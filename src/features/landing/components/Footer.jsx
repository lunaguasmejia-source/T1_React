import React from 'react'
import { NavLink } from 'react-router-dom'

const BRAND = 'LUNA'

const colors = {
  cream: '#f7f3ec',
  sand: '#ece3d6',
  ink: '#2b2622',
  muted: '#7a6f66',
}

const serif = { fontFamily: "Georgia, 'Times New Roman', serif", color: colors.ink }

const linkStyle = { color: colors.muted }

const links = [
  { label: 'Inicio', to: '/' },
  { label: 'Productos', href: '/#productos' },
  { label: 'Privacidad', href: '#' },
  { label: 'Términos', href: '#' },
]

export const Footer = () => {
  return (
    <footer style={{ backgroundColor: colors.cream, borderTop: `1px solid ${colors.sand}` }}>
      <div className="container py-5 text-center">
        <p className="fs-3 fw-light mb-1" style={{ ...serif, letterSpacing: '0.15em' }}>
          {BRAND}
        </p>
        <p className="mb-4" style={linkStyle}>
          Ingredientes mínimos. Brillo máximo.
        </p>

        <ul className="list-unstyled d-flex flex-wrap justify-content-center gap-4 mb-4">
          {links.map(({ label, to, href }) => (
            <li key={label}>
              {to ? (
                <NavLink to={to} className="text-decoration-none small" style={linkStyle}>
                  {label}
                </NavLink>
              ) : (
                <a href={href} className="text-decoration-none small" style={linkStyle}>
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <p
          className="small mb-0 pt-4"
          style={{ borderTop: `1px solid ${colors.sand}`, color: colors.muted }}
        >
          © {new Date().getFullYear()} {BRAND}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
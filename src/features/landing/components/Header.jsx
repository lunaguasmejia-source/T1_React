import React from 'react';
import { NavLink } from 'react-router-dom';

const BRAND = 'LUNA';

const colors = {
  cream: '#f7f3ec',
  sand: '#ece3d6',
  ink: '#2b2622',
};

const serif = { fontFamily: "Georgia, 'Times New Roman', serif", color: colors.ink };

// Iconos en SVG (estilo línea), sin necesidad de instalar nada
const iconPaths = {
  home: (
    <>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </>
  ),
  bag: (
    <>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  layers: (
    <>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </>
  ),
  user: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  tv: (
    <>
      <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
      <polyline points="17 2 12 7 7 2" />
    </>
  ),
};

const Icon = ({ name }) => (
  <svg
    className="me-2"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {iconPaths[name]}
  </svg>
);

const links = [
  { to: '/', label: 'Inicio', icon: 'home', end: true },
  { to: '/Props', label: 'Props', icon: 'layers' },
  { to: '/Login', label: 'Iniciar sesión', icon: 'user' },
  { to: '/randm', label: 'Rick and Morty', icon: 'tv' },
];

const categories = ['Limpiadores', 'Sérums', 'Hidratantes', 'Protección solar'];

const linkClass = 'nav-link d-flex align-items-center';

export const Header = () => {
  return (
    <header className="sticky-top">
      <nav
        className="navbar md:navbar-expand"
        style={{ backgroundColor: colors.cream, borderBottom: `1px solid ${colors.sand}` }}
      >
        <div className="container-fluid">
          <NavLink className="navbar-brand fs-3 fw-light" to="/" style={{ ...serif, letterSpacing: '0.15em' }}>
            {BRAND}
          </NavLink>

          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarDrawer"
            aria-controls="navbarDrawer"
            aria-expanded="false"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon" aria-hidden="true"></span>
          </button>

          <dialog
            className="drawer drawer-end"
            tabIndex={-1}
            id="navbarDrawer"
            aria-labelledby="navbarDrawerLabel"
          >
            <div className="drawer-header">
              <h5 className="drawer-title" id="navbarDrawerLabel">Menú</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Cerrar"
              ></button>
            </div>

            <div className="drawer-body mb-2 md:mb-0">
              <ul className="nav navbar-nav me-auto">
                {links.slice(0, 1).map(({ to, label, icon, end }) => (
                  <li className="nav-item" key={to}>
                    <NavLink className={linkClass} to={to} end={end}>
                      <Icon name={icon} />
                      {label}
                    </NavLink>
                  </li>
                ))}

                <li className="nav-item">
                  <button
                    className={linkClass}
                    type="button"
                    data-bs-toggle="menu"
                    aria-expanded="false"
                  >
                    <Icon name="bag" />
                    Productos
                  </button>
                  <div className="menu">
                    {categories.map((cat) => (
                      <a className="menu-item" href="/#productos" key={cat}>
                        {cat}
                      </a>
                    ))}
                    <hr className="menu-divider" />
                    <a className="menu-item" href="/#productos">Ver todo</a>
                  </div>
                </li>

                {links.slice(1).map(({ to, label, icon }) => (
                  <li className="nav-item" key={to}>
                    <NavLink className={linkClass} to={to}>
                      <Icon name={icon} />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </dialog>
        </div>
      </nav>
    </header>
  );
};
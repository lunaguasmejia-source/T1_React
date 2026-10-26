import React from 'react';
import { NavLink } from 'react-router-dom';

const BRAND = 'LUNA';

const colors = {
  cream: '#f7f3ec',
  sand: '#ece3d6',
  ink: '#2b2622',
};

const serif = { fontFamily: "Georgia, 'Times New Roman', serif", color: colors.ink };

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/Props', label: 'Props' },
  { to: '/Login', label: 'Iniciar sesión' },
  {to: '/randm', label: 'Rickandmorty'}
];

const categories = ['Limpiadores', 'Sérums', 'Hidratantes', 'Protección solar'];

export const Header = () => {
  return (
    <header>
      <nav
        className="navbar md:navbar-expand xl:sticky-top"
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
                {links.slice(0, 1).map(({ to, label, end }) => (
                  <li className="nav-item" key={to}>
                    <NavLink className="nav-link" to={to} end={end}>
                      {label}
                    </NavLink>
                  </li>
                ))}

                <li className="nav-item">
                  <button
                    className="nav-link"
                    type="button"
                    data-bs-toggle="menu"
                    aria-expanded="false"
                  >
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

                {links.slice(1).map(({ to, label }) => (
                  <li className="nav-item" key={to}>
                    <NavLink className="nav-link" to={to}>
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <form className="hstack gap-2" role="search" onSubmit={(e) => e.preventDefault()}>
                <input
                  className="form-control"
                  type="search"
                  placeholder="Buscar"
                  aria-label="Buscar"
                />
                <button className="btn-solid theme-secondary" type="submit">
                  Buscar
                </button>
              </form>
            </div>
          </dialog>
        </div>
      </nav>
    </header>
  );
};
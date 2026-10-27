import React from 'react';
import { NavLink } from 'react-router-dom';

const colors = {
  cream: '#f7f3ec',
  sand: '#ece3d6',
  terracotta: '#c98f7d',
  ink: '#2b2622',
  muted: '#7a6f66',
};

const serif = { fontFamily: "Georgia, 'Times New Roman', serif", color: colors.ink };

const inputStyle = { backgroundColor: colors.cream, borderColor: colors.sand };

export const Login = ({ onSubmit }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(e);
  };

  return (
    <div style={{ backgroundColor: colors.sand }}>
      <div
        className="container d-flex align-items-center justify-content-center py-5"
        style={{ minHeight: '70vh' }}
      >
        <div
          className="card border-0 shadow-sm rounded-4 w-100"
          style={{ maxWidth: 420, backgroundColor: colors.cream }}
        >
          <div className="card-body p-4 p-md-5">
            <div className="text-center mb-4">
              <h1 className="h3 mb-1" style={serif}>Bienvenida de nuevo</h1>
              <p className="mb-0" style={{ color: colors.muted }}>
                Ingresa tus datos para continuar
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="loginEmail" className="form-label fw-semibold small">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg rounded-pill px-4"
                  style={inputStyle}
                  id="loginEmail"
                  placeholder="tucorreo@ejemplo.com"
                  aria-describedby="loginEmailHelp"
                  autoComplete="email"
                  required
                />
                <div id="loginEmailHelp" className="form-text">
                  Nunca compartiremos tu correo con nadie más.
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="loginPassword" className="form-label fw-semibold small">
                  Contraseña
                </label>
                <input
                  type="password"
                  className="form-control form-control-lg rounded-pill px-4"
                  style={inputStyle}
                  id="loginPassword"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
              </div>

              <div className="form-check mb-4">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="loginRemember"
                />
                <label
                  className="form-check-label small"
                  htmlFor="loginRemember"
                  style={{ color: colors.muted }}
                >
                  Recordarme
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-lg w-100 rounded-pill text-white"
                style={{ backgroundColor: colors.terracotta, borderColor: colors.terracotta }}
              >
                Iniciar sesión
              </button>

              <div className="d-flex align-items-center my-4">
                <hr className="flex-grow-1 m-0" style={{ color: colors.sand }} />
                <span className="px-3 small" style={{ color: colors.muted }}>
                  ¿Problemas para entrar?
                </span>
                <hr className="flex-grow-1 m-0" style={{ color: colors.sand }} />
              </div>

              <div className="d-grid gap-2">
                <NavLink
                  to="/recuperar"
                  className="btn rounded-pill"
                  style={{ color: colors.terracotta, borderColor: colors.terracotta }}
                >
                  Recuperar cuenta
                </NavLink>

                <NavLink
                  to="/crear-cuenta"
                  className="btn rounded-pill"
                  style={{ backgroundColor: colors.sand, borderColor: colors.sand, color: colors.ink }}
                >
                  Crear cuenta
                </NavLink>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
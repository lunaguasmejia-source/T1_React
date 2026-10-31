import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const colors = {
  cream: '#f7f3ec',
  sand: '#ece3d6',
  terracotta: '#c98f7d',
  ink: '#2b2622',
  muted: '#5f554d',
};

const serif = { fontFamily: "Georgia, 'Times New Roman', serif", color: colors.ink };

const inputStyle = { backgroundColor: colors.cream, borderColor: colors.sand };

const fields = [
  { name: 'name', label: 'Nombre completo', type: 'text', placeholder: 'Tu nombre', autoComplete: 'name' },
  { name: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'tucorreo@ejemplo.com', autoComplete: 'email' },
  { name: 'password', label: 'Contraseña', type: 'password', placeholder: 'Mínimo 8 caracteres', autoComplete: 'new-password' },
  { name: 'confirm', label: 'Confirmar contraseña', type: 'password', placeholder: 'Repite tu contraseña', autoComplete: 'new-password' },
];

const initialForm = { name: '', email: '', password: '', confirm: '', terms: false };

export const CrearCuenta = ({ onSubmit }) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [created, setCreated] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setError('');
    if (onSubmit) onSubmit({ name: form.name, email: form.email, password: form.password });
    setCreated(true);
  };

  return (
    <main style={{ backgroundColor: colors.sand }}>
      <div
        className="container d-flex align-items-center justify-content-center py-5"
        style={{ minHeight: '70vh' }}
      >
        <div
          className="card border-0 shadow-sm rounded-4 w-100"
          style={{ maxWidth: 420, backgroundColor: colors.cream }}
        >
          <div className="card-body p-4 p-md-5">
            {created ? (
              <div className="text-center">
                <h1 className="h3 mb-2" style={serif}>¡Cuenta creada!</h1>
                <p className="mb-4" style={{ color: colors.muted }}>
                  Bienvenida, {form.name}. Ya puedes iniciar sesión con tu correo.
                </p>
                <NavLink
                  to="/Login"
                  className="btn btn-lg w-100 rounded-pill text-white"
                  style={{ backgroundColor: colors.terracotta, borderColor: colors.terracotta }}
                >
                  Ir a iniciar sesión
                </NavLink>
              </div>
            ) : (
              <>
                <div className="text-center mb-4">
                  <h1 className="h3 mb-1" style={serif}>Crear cuenta</h1>
                  <p className="mb-0" style={{ color: colors.muted }}>
                    Completa tus datos para unirte
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  {fields.map(({ name, label, type, placeholder, autoComplete }) => (
                    <div className="mb-3" key={name}>
                      <label htmlFor={`crear-${name}`} className="form-label fw-semibold small">
                        {label}
                      </label>
                      <input
                        type={type}
                        className="form-control form-control-lg rounded-pill px-4"
                        style={inputStyle}
                        id={`crear-${name}`}
                        name={name}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        value={form[name]}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  ))}

                  <div className="form-check mb-4">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="crear-terms"
                      name="terms"
                      checked={form.terms}
                      onChange={handleChange}
                      required
                    />
                    <label
                      className="form-check-label small"
                      htmlFor="crear-terms"
                      style={{ color: colors.muted }}
                    >
                      Acepto los términos y la política de privacidad
                    </label>
                  </div>

                  {error && (
                    <div className="alert alert-danger py-2 small" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-lg w-100 rounded-pill text-white"
                    style={{ backgroundColor: colors.terracotta, borderColor: colors.terracotta }}
                  >
                    Crear cuenta
                  </button>

                  <div className="text-center mt-4">
                    <NavLink
                      to="/Login"
                      className="small text-decoration-none"
                      style={{ color: colors.muted }}
                    >
                      ¿Ya tienes cuenta? Inicia sesión
                    </NavLink>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default CrearCuenta;
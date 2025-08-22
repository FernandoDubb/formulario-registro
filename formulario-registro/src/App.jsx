import { useState } from "react";
import Swal from "sweetalert2";

export default function App() {
  // Estados
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({ name: false, email: false, password: false });

  // Validaciones
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const pwdRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

  const nameError =
    name.trim().length === 0 ? "El nombre es obligatorio" :
    name.trim().length < 3 ? "Mínimo 3 caracteres" : "";

  const emailError =
    email.trim().length === 0 ? "El correo es obligatorio" :
    !emailRegex.test(email) ? "Correo electrónico no válido" : "";

  const passwordError =
    password.length === 0 ? "La contraseña es obligatoria" :
    !pwdRegex.test(password) ? "Mínimo 6 caracteres, con 1 mayúscula y 1 número" : "";

  const isFormValid = !nameError && !emailError && !passwordError;

  // Enviar formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });

    if (!isFormValid) {
      Swal.fire({
        icon: "error",
        title: "Revisa los campos",
        text: "Corrige los errores antes de continuar.",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "¡Registro exitoso!",
      text: `¡Bienvenido, ${name}!`,
    });

    // Resetear formulario
    setName("");
    setEmail("");
    setPassword("");
    setTouched({ name: false, email: false, password: false });
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center">
      <div className="row justify-content-center w-100">
        <div className="col-md-6">
          <div className="card shadow rounded-4">
            <div className="card-body p-4">
              <h1 className="h3 text-center mb-4">Registro de Usuario</h1>

              <form onSubmit={handleSubmit} noValidate>
                {/* Nombre */}
                <div className="mb-3">
                  <label className="form-label">Nombre de usuario</label>
                  <input
                    type="text"
                    className={`form-control ${
                      touched.name ? (nameError ? "is-invalid" : "is-valid") : ""
                    }`}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setTouched({ ...touched, name: true })}
                  />
                  {touched.name && nameError && (
                    <div className="invalid-feedback">{nameError}</div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Correo electrónico</label>
                  <input
                    type="email"
                    className={`form-control ${
                      touched.email ? (emailError ? "is-invalid" : "is-valid") : ""
                    }`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched({ ...touched, email: true })}
                  />
                  {touched.email && emailError && (
                    <div className="invalid-feedback">{emailError}</div>
                  )}
                </div>

                {/* Contraseña */}
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className={`form-control ${
                      touched.password ? (passwordError ? "is-invalid" : "is-valid") : ""
                    }`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => setTouched({ ...touched, password: true })}
                  />
                  {touched.password && passwordError && (
                    <div className="invalid-feedback">{passwordError}</div>
                  )}
                  <div className="form-text">
                    Debe tener al menos 6 caracteres, una mayúscula y un número.
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={!isFormValid}
                >
                  Registrar
                </button>
              </form>

              <p className="text-center text-muted small mt-3 mb-0">
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

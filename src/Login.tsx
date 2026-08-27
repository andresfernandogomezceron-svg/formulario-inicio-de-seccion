import { useState } from "react"
import { useForm } from "react-hook-form"

type FormularioLogin = {
  correo: string
  password: string
}

type LoginProps = {
  onLogin: () => void
}

function Login({ onLogin }: LoginProps) {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormularioLogin>()

  const [error, setError] = useState("")
  const [mensaje, setMensaje] = useState("")

  const iniciarSesion = (data: FormularioLogin) => {

    const usuarioGuardado = localStorage.getItem("usuario")

    if (!usuarioGuardado) {
      setError("No existe ningún usuario registrado")
      setMensaje("")
      return
    }

    const usuario = JSON.parse(usuarioGuardado)

    if (
      data.correo !== usuario.correo ||
      data.password !== usuario.password
    ) {
      setError("Correo o contraseña incorrectos")
      setMensaje("")
      return
    }

    setError("")
    setMensaje(`Bienvenido ${usuario.nombre}`)

    onLogin()
  }

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow">

            <div className="card-body">

              <h1 className="text-center mb-4">
                Iniciar sesión
              </h1>

              <form onSubmit={handleSubmit(iniciarSesion)}>

                <div className="mb-3">
                  <label className="form-label">
                    Correo
                  </label>

                  <input
                    type="email"
                    className={`form-control ${
                      errors.correo ? "is-invalid" : ""
                    }`}
                    {...register("correo", {
                      required: "El correo es obligatorio"
                    })}
                  />

                  {errors.correo && (
                    <div className="invalid-feedback">
                      {errors.correo.message}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Contraseña
                  </label>

                  <input
                    type="password"
                    className={`form-control ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    {...register("password", {
                      required: "La contraseña es obligatoria"
                    })}
                  />

                  {errors.password && (
                    <div className="invalid-feedback">
                      {errors.password.message}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Iniciar sesión
                </button>

                {error && (
                  <div className="alert alert-danger mt-3">
                    {error}
                  </div>
                )}

                {mensaje && (
                  <div className="alert alert-success mt-3">
                    {mensaje}
                  </div>
                )}

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Login
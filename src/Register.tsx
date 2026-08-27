import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { userSchema, type userForm } from "./schemas/user"

function Register() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<userForm>({
    resolver: zodResolver(userSchema)
  })

  const [error, setError] = useState("")
  const [mensaje, setMensaje] = useState("")

  const guardarUsuario = (data: userForm) => {

    if (data.password !== data.confirmarPassword) {
      setError("Las contraseñas no coinciden")
      setMensaje("")
      return
    }

    setError("")

    const usuario = {
      nombre: data.nombre,
      correo: data.correo,
      password: data.password
    }

    localStorage.setItem("usuario", JSON.stringify(usuario))

    setMensaje("Usuario registrado correctamente")
  }

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow">

            <div className="card-body">

              <h1 className="text-center mb-4">
                Crear cuenta
              </h1>

              <form onSubmit={handleSubmit(guardarUsuario)}>

                <div className="mb-3">
                  <label className="form-label">
                    Nombre
                  </label>

                  <input
                    type="text"
                    className={`form-control ${
                      errors.nombre ? "is-invalid" : ""
                    }`}
                    {...register("nombre")}
                  />

                  {errors.nombre && (
                    <div className="invalid-feedback">
                      {errors.nombre.message}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Correo
                  </label>

                  <input
                    type="email"
                    className={`form-control ${
                      errors.correo ? "is-invalid" : ""
                    }`}
                    {...register("correo")}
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
                    {...register("password")}
                  />

                  {errors.password && (
                    <div className="invalid-feedback">
                      {errors.password.message}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Confirmar contraseña
                  </label>

                  <input
                    type="password"
                    className={`form-control ${
                      errors.confirmarPassword ? "is-invalid" : ""
                    }`}
                    {...register("confirmarPassword")}
                  />

                  {errors.confirmarPassword && (
                    <div className="invalid-feedback">
                      {errors.confirmarPassword.message}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Crear cuenta
                </button>

                {error && (

                  <center>
                  <div className="alert alert-danger mt-3">
                    {error}
                  </div>
                  </center>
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

export default Register
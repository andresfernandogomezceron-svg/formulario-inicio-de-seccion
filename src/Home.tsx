type HomeProps = {
  onLogout: () => void
}

function Home({ onLogout }: HomeProps) {

  const usuarioGuardado = localStorage.getItem("usuario")

  const usuario = usuarioGuardado
    ? JSON.parse(usuarioGuardado)
    : null

  return (
    <div className="home-page">

      <div className="home-card">

        <div className="home-icon">
          
        </div>

        <h1>¡Bienvenido al sistema!</h1>

        {usuario && (
          <div className="user-info">
            <h2>Hola, {usuario.nombre}</h2>

            <p>
              <strong>Correo:</strong> {usuario.correo}
            </p>
          </div>
        )}

        <p className="welcome-text">
          Has iniciado sesión correctamente.
        </p>

        <button
          className="logout-button"
          onClick={onLogout}
        >
          Cerrar sesión
        </button>

      </div>

    </div>
  )
}

export default Home
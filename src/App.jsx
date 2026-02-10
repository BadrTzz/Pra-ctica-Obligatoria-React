import { useAuth } from "./context/AuthContext";
import { GoogleLogin } from "@react-oauth/google";
import { TaskProvider } from "./context/TaskContext";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";

function App() {
  // obtenemos el ususario y las funciones de login y logout
  const { user, login, logout } = useAuth();

  // si no hay ususario mostrar la pantalla de login 
  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #e3f2fd, #f5f7fa)",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "2.5rem",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            textAlign: "center",
            width: "100%",
            maxWidth: "400px",
          }}
        > 
          <h2 style={{ marginBottom: "0.5rem" }}>Gestor de Tareas</h2>
          <p style={{ marginBottom: "1.5rem", color: "#555" }}>
            Inicia sesión con Google para continuar
          </p>
          {/* boton de login con google */}
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              // enviamos el token al contexto de autentificacion 
              login(credentialResponse.credential);
            }}
            onError={() => {
              console.log("Error al iniciar sesión");
            }}
          />
        </div>
      </div>
    );
  }

  // si hay  usuario que se muestre la app principal con las tareas
  return (
    <TaskProvider>
      <div
        style={{
          minHeight: "100vh",
          background: "#f5f7fa",
          padding: "2rem",
        }}
      >
        
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <h1>Gestor de Tareas</h1>

          {/* informacion del usuario*/}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            {/* foto del ususario*/}
            <img 
              src={user.picture}
              alt="Usuario"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
              }}
            />
             {/* nombre del usuario */}
            <span style={{ fontWeight: "500" }}>{user.name}</span>
              {/* boton para cerrar sesion */}
            <button
              onClick={logout}
              style={{
                padding: "0.4rem 0.8rem",
                borderRadius: "6px",
                border: "none",
                background: "#ef5350",
                color: "white",
                cursor: "pointer",
                marginLeft: "0.5rem",
              }}
            >
              Cerrar sesión
            </button>
          </div>
        </header>

        {/* formulario para crear tareas */}
        <TaskForm />

        {/* columnas de tareas */}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginTop: "2rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        > {/* tareas y sus tipos  */}
          <Column title="Pendientes" status="todo" />
          <Column title="En Progreso" status="progress" />
          <Column title="Hechas" status="done" />
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;

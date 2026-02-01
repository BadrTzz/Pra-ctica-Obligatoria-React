import { TaskProvider } from "./context/TaskContext";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";

function App() {
  return (
    <TaskProvider>
      <h1>Gestor de Tareas</h1>
      <TaskForm />

      <div style={{ display: "flex", gap: "1rem" }}>
        <Column title="Pendientes" status="todo" />
        <Column title="En Progreso" status="progress" />
        <Column title="Hechas" status="done" />
      </div>
    </TaskProvider>
  );
}

export default App;

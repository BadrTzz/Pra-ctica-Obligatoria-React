import { useTasks } from "../context/TaskContext";

const TaskCard = ({ task }) => {
  const { tasks, setTasks } = useTasks();

  const deleteTask = () => {
    setTasks(tasks.filter((t) => t.id !== task.id));
  };

  const moveTask = () => {
    let newStatus = task.status;

    if (task.status === "todo") newStatus = "progress";
    else if (task.status === "progress") newStatus = "done";

    setTasks(
      tasks.map((t) =>
        t.id === task.id ? { ...t, status: newStatus } : t
      )
    );
  };

  return (
    <div
      style={{
        border:
          task.priority === "Alta"
            ? "2px solid red"
            : "1px solid gray",
        padding: "0.5rem",
        marginBottom: "0.5rem",
      }}
    >
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <p>Prioridad: {task.priority}</p>

      <button onClick={moveTask}>Mover</button>
      <button onClick={deleteTask}>Borrar</button>
    </div>
  );
};

export default TaskCard;

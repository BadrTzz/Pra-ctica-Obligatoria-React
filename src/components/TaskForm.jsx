import { useForm } from "../hooks/useForm";
import { useTasks } from "../context/TaskContext";

const TaskForm = () => {
  const { tasks, setTasks } = useTasks();

  const { values, handleChange, reset } = useForm({
    title: "",
    description: "",
    priority: "Media",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title: values.title,
      description: values.description,
      priority: values.priority,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
    reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Título"
        value={values.title}
        onChange={handleChange}
        required
      />

      <input
        name="description"
        placeholder="Descripción"
        value={values.description}
        onChange={handleChange}
      />

      <select
        name="priority"
        value={values.priority}
        onChange={handleChange}
      >
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>

      <button>Agregar tarea</button>
    </form>
  );
};

export default TaskForm;

import api from "../services/api";

export default function TaskCard({ task, onDelete, onToggle, onEdit }) {
  const deleteTask = async () => {
    await api.delete(`/tasks/${task._id}`);
    onDelete(task._id);
  };

  const toggleComplete = async () => {
    const res = await api.put(`/tasks/${task._id}`, {
      completed: !task.completed,
    });
    onToggle(res.data);
  };

  const editTask = async () => {
    const newTitle = prompt("Edit task title", task.title);
    if (!newTitle) return;

    const newPriority = prompt("Edit priority (Low / Normal / High)", task.priority);
    const newDueDate = prompt("Edit due date (YYYY-MM-DD)", task.dueDate ? task.dueDate.split('T')[0] : "");

    const res = await api.put(`/tasks/${task._id}`, {
      title: newTitle,
      priority: newPriority,
      dueDate: newDueDate,
    });

    onEdit(res.data);
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={toggleComplete}
      />

      <span style={{ textDecoration: task.completed ? "line-through" : "none", marginRight: "10px" }}>
        {task.title}
      </span>

      <span style={{ marginRight: "10px" }}>
        [Priority: {task.priority}]
      </span>

      <span style={{ marginRight: "10px" }}>
        [Due: {task.dueDate ? task.dueDate.split('T')[0] : "N/A"}]
      </span>

      <button onClick={editTask}>Edit</button>
      <button onClick={deleteTask}>Delete</button>
    </li>
  );
}

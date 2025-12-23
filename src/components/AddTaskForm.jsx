import { useState } from "react";
import api from "../services/api";

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [dueDate, setDueDate] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    const res = await api.post("/tasks", { title, priority, dueDate });
    onAdd(res.data);
    setTitle("");
    setPriority("Normal");
    setDueDate("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="Low">Low</option>
        <option value="Normal">Normal</option>
        <option value="High">High</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button>Add Task</button>
    </form>
  );
}

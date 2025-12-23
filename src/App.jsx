import { useEffect, useState } from "react";
import api from "./services/api";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all / completed / pending

  useEffect(() => {
    api.get("/tasks").then((res) => setTasks(res.data));
  }, []);

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task._id !== id));
  };

  const toggleTask = (updatedTask) => {
    setTasks(
      tasks.map((task) =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );
  };

  const editTask = (updatedTask) => {
    setTasks(
      tasks.map((task) =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );
  };

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true; // all
  });

  return (
    <div>
      <Header />
      <AddTaskForm onAdd={(task) => setTasks([...tasks, task])} />

      {/* Filter Buttons */}
      <div style={{ margin: "10px 0" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;

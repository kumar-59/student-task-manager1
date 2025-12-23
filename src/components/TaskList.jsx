import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  return (
    <ul>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

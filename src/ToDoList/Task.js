export const Task = ({ key, task, onDelete, onToggle }) => {
  return (
    <li key={key}>
      <span>{task.text}</span>
      <input type="checkbox" checked={task.completed} onChange={onToggle} /> 
      <button onClick={onDelete}>Delete</button>
    </li>
  );
}
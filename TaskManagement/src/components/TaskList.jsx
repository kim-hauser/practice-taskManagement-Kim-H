import { Link } from "react-router-dom";
import { tasks } from "../data/mockTasks";

function TaskList() {
  return (
    <div className="container">
      <h1>Task Management</h1>
      <h2>Active Tasks</h2>

      {tasks.map((task) => (
        <div className="task-card" key={task.id}>
          <Link className="task-link" to={`/task/${task.id}`}>
            {task.title}
          </Link>

          <p className="task-desc">{task.description}</p>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
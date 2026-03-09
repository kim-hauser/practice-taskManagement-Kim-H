import { useParams, Link } from "react-router-dom";
import { tasks } from "../data/mockTasks";

function TaskDetail() {
  const { id } = useParams();

  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return <p>Task not found.</p>;
  }

  return (
    <div className="container">
      <div className="task-card">
        <h2>{task.title}</h2>
        <p>{task.description}</p>

        <br />
        <Link className="task-link" to="/">← Back to Task List</Link>
      </div>
    </div>
  );
}

export default TaskDetail;
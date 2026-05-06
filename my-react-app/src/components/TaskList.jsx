import TaskCard from './TaskCard';

export default function TaskList({ tasks, onUpdate, onDelete }) {
  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <div key={task._id} className="task-item" style={{ animationDelay: `${index * 0.05}s` }}>
          <TaskCard
            task={task}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}

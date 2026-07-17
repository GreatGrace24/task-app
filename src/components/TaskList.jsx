import TaskCard from "./TaskCard";

function TaskList({ tasks, onComplete, onDelete, onStart, onUpdate }) {


  console.log(tasks);
  if (tasks.length === 0) {
    return (
      <div
        className="
          bg-white
          rounded-2xl
          shadow-md
          p-10
          text-center
        "
      >
        <h3 className="text-xl font-bold text-gray-700">
          No tasks yet 🎯
        </h3>

        <p className="text-gray-500 mt-2">
          Click "+ New Task" to create your first task.
        </p>

      </div>
    );
  }


  return (
    <div>

      <h2
        className="
          text-2xl
          font-bold
          text-gray-800
          mb-6
        "
      >
        Your Tasks
      </h2>


      <div className="space-y-4">

        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            {...task}
            onComplete={onComplete}
            onDelete={onDelete}
            onStart={onStart}
            onUpdate={onUpdate}
          />
        ))}

      </div>

    </div>
  );
}

export default TaskList;
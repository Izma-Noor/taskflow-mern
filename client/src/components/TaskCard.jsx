function TaskCard({
  task,
  index,
  deleteTask,
  editTask,
  toggleComplete,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-3">
        {task.title}
      </h2>

      <p className="text-gray-600 mb-5">
        {task.description}
      </p>

      <div className="flex justify-between items-center">

        <span
          className={`px-4 py-2 rounded-full text-sm ${
            task.completed
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>

        <div className="flex gap-2">

          <button
            onClick={() => toggleComplete(task._id)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Complete
          </button>

          <button
            onClick={() => editTask(task)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={() => deleteTask(task._id)}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default TaskCard;
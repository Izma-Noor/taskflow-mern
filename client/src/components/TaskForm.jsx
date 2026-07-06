import { useState } from "react";
import API from "../api/taskApi";
function TaskForm({ addTask }) {
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  console.log("Submitting...");
const handleSubmit = async (e) => {
  e.preventDefault();

  if (title.trim() === "" || description.trim() === "") {
    alert("Please fill all fields");
    return;
  }

  try {
    console.log("Sending request...");
    const response = await API.post("/tasks", {
      title,
      description,
    });
console.log(response.data);
    addTask(response.data);

    setTitle("");
    setDescription("");
  } catch (error) {
    console.error(error);
    alert("Failed to save task");
  }
};
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

      <h2 className="text-2xl font-bold mb-6">
        Add New Task
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4 h-32"
        />

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Add Task
        </button>

      </form>

    </div>
  );
}

export default TaskForm;
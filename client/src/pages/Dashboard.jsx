import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/taskApi";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Check login
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("user"));
    setUser(savedUser);

    fetchTasks();
  }, [navigate]);

  // Add Task
  const addTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Task
  const editTask = async (task) => {
    const newTitle = prompt("Enter new title", task.title);

    if (!newTitle) return;

    try {
      const response = await API.put(`/tasks/${task._id}`, {
        title: newTitle,
        description: task.description,
        completed: task.completed,
      });

      setTasks((prevTasks) =>
        prevTasks.map((t) =>
          t._id === task._id ? response.data : t
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Toggle Complete
  const toggleComplete = async (id) => {
    try {
      const task = tasks.find((t) => t._id === id);

      const response = await API.put(`/tasks/${id}`, {
        title: task.title,
        description: task.description,
        completed: !task.completed,
      });

      setTasks((prevTasks) =>
        prevTasks.map((t) =>
          t._id === id ? response.data : t
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-4xl font-bold mb-2">
            Welcome, {user?.name || "User"} 👋
          </h1>

          <p className="text-gray-600 mb-8">
            Manage all your tasks from one place.
          </p>

          <TaskForm addTask={addTask} />

          <input
            type="text"
            placeholder="Search task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-3 rounded-lg mb-6"
          />

          <h2 className="text-2xl font-semibold mb-6">
            My Tasks
          </h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">
              No tasks yet. Add your first task!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks
                .filter((task) =>
                  task.title
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    deleteTask={deleteTask}
                    editTask={editTask}
                    toggleComplete={toggleComplete}
                  />
                ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default Dashboard;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import API from "../api/taskApi";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const response = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      toast.success(response.data.message);

      setName("");
      setEmail("");
      setPassword("");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Registration Failed"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-[90vh] bg-gray-100 flex justify-center items-center">
        <div className="bg-white p-10 rounded-xl shadow-lg w-[400px]">

          <h1 className="text-3xl font-bold text-center mb-8">
            Register
          </h1>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-3 rounded-lg outline-none focus:border-blue-600"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded-lg outline-none focus:border-blue-600"
            />
          </div>

          <div className="mb-8">
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded-lg outline-none focus:border-blue-600"
            />
          </div>

          <button
            onClick={handleRegister}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 duration-300"
          >
            Register
          </button>

        </div>
      </div>
    </>
  );
}

export default Register;
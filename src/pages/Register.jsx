import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form.name);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white max-w-[380px] w-full p-7 rounded-2xl shadow-2xl text-sm text-gray-600"
      >
        <h2 className="text-3xl font-bold mb-2 text-center text-gray-900">
          Create Account 
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Join CA Monk today
        </p>

        {/* Name */}
        <div className="flex items-center mb-4 border rounded-lg px-3 py-2.5 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-500">
          <svg width="18" height="18" viewBox="0 0 15 15" fill="none">
            <path
              d="M3.125 13.125a4.375 4.375 0 0 1 8.75 0M10 4.375a2.5 2.5 0 1 1-5 0"
              stroke="#6B7280"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Full name"
            required
            className="w-full bg-transparent outline-none px-2"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        </div>

        {/* Email */}
        <div className="flex items-center mb-4 border rounded-lg px-3 py-2.5 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-500">
          <svg width="18" height="18" viewBox="0 0 15 15" fill="none">
            <path
              d="m2.5 4.375 3.875 2.906c.667.5 1.583.5 2.25 0L12.5 4.375"
              stroke="#6B7280"
              strokeWidth="1.3"
            />
            <path
              d="M11.875 3.125h-8.75c-.69 0-1.25.56-1.25 1.25v6.25c0 .69.56 1.25 1.25 1.25h8.75c.69 0 1.25-.56 1.25-1.25v-6.25c0-.69-.56-1.25-1.25-1.25Z"
              stroke="#6B7280"
              strokeWidth="1.3"
            />
          </svg>
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full bg-transparent outline-none px-2"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        {/* Password */}
        <div className="flex items-center mb-6 border rounded-lg px-3 py-2.5 bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-500">
          <svg width="18" height="18" viewBox="0 0 15 15" fill="none">
            <rect
              x="3.75"
              y="6.875"
              width="7.5"
              height="5"
              rx="1"
              stroke="#6B7280"
              strokeWidth="1.3"
            />
          </svg>
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full bg-transparent outline-none px-2"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        </div>

        <Button className="w-full py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold">
          Create Account
        </Button>

        <p className="text-center mt-6 text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

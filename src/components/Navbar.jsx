import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <nav className="sticky top-0 z-50 border-b bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          PM<span className="text-indigo-600">Blog</span>
        </h1>

        {/* Actions */}
        <div className="flex items-center gap-4">

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="h-9 w-9 flex items-center justify-center rounded-full border
                       border-gray-300 dark:border-gray-700
                       bg-gray-100 dark:bg-gray-800
                       text-gray-700 dark:text-gray-200
                       hover:bg-gray-200 dark:hover:bg-gray-700
                       transition"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Auth */}
          {!user ? (
            <Link to="/login">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                Login / Register
              </Button>
            </Link>
          ) : (
            <div className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-200">
              <User className="w-4 h-4" />
              {user.name}
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
}

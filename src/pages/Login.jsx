import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (isAdmin) => {
    login(isAdmin);
    toast.success(`Logged in as ${isAdmin ? "Admin" : "User"}`);
    navigate(isAdmin ? "/admin" : "/books");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Log In</h2>
        <p className="mb-4 text-gray-600">Select your role to continue:</p>
        <div className="flex gap-4">
          <button
            onClick={() => handleLogin(false)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Log in as User
          </button>
          <button
            onClick={() => handleLogin(true)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Log in as Admin
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;

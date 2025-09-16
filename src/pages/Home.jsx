import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import bookAnimation from "../assets/animations/book.json";
import { useAuth } from "../hooks/useAuth";

function Home() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <Lottie animationData={bookAnimation} className="w-64 h-64 mb-6" />
      <h1 className="text-3xl font-bold mb-4 text-gray-800">
        Library Management System
      </h1>
      <p className="text-lg mb-6 text-center text-gray-600 max-w-md">
        Discover books in English and Nepali, borrow your favorites, or get
        AI-powered recommendations.
      </p>
      <div className="flex gap-4">
        <Link
          to="/books"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Browse Books
        </Link>
        {!user && (
          <Link
            to="/login"
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
          >
            Log In
          </Link>
        )}
      </div>
    </div>
  );
}

export default Home;

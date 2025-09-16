import { useState } from "react";
import { useBooks, useBorrowBook } from "../hooks/useBooks";
import { suggestBook } from "../api/ai";
import BookList from "../components/BookList";
import BorrowButton from "../components/BorrowButton";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";

function Books() {
  const { user } = useAuth();
  const { data: books, isLoading, error } = useBooks();
  const { mutate: borrowBook } = useBorrowBook();
  const [category, setCategory] = useState("");
  const [language, setLanguage] = useState("");
  const [preference, setPreference] = useState("");
  const [aiSuggestion, setAiSuggestion] = useState(null);

  const handleBorrow = (bookId) => {
    borrowBook(
      { bookId, userId: user.id || "user1" },
      {
        onSuccess: () => toast.success("Book borrowed successfully!"),
        onError: () => toast.error("Failed to borrow book."),
      }
    );
  };

  const handleAISuggestion = async () => {
    try {
      const suggestion = await suggestBook(preference, language || "English");
      setAiSuggestion(suggestion);
      toast.success("Book suggestion generated!");
    } catch (err) {
      toast.error("Failed to get AI suggestion.");
    }
  };

  const filteredBooks = books?.filter(
    (book) =>
      (!category || book.category === category) &&
      (!language || book.language === language)
  );

  if (isLoading) return <div className="text-center p-4">Loading...</div>;
  if (error)
    return (
      <div className="text-center p-4 text-red-500">Error: {error.message}</div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Browse Books</h1>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 p-2 border rounded w-full sm:w-40"
          >
            <option value="">All Categories</option>
            <option value="Fiction">Fiction</option>
            <option value="Poetry">Poetry</option>
            <option value="Non-Fiction">Non-Fiction</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-1 p-2 border rounded w-full sm:w-40"
          >
            <option value="">All Languages</option>
            <option value="English">English</option>
            <option value="Nepali">Nepali</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            AI Recommendation
          </label>
          <input
            type="text"
            value={preference}
            onChange={(e) => setPreference(e.target.value)}
            placeholder="e.g., Sci-Fi, Romance"
            className="mt-1 p-2 border rounded w-full sm:w-40"
          />
          <button
            onClick={handleAISuggestion}
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Get AI Suggestion
          </button>
        </div>
      </div>
      {aiSuggestion && (
        <div className="mb-6 p-4 bg-white rounded shadow">
          <h2 className="text-lg font-semibold">AI Suggestion</h2>
          <p>{aiSuggestion}</p>
        </div>
      )}
      <BookList
        books={filteredBooks}
        renderAction={(book) => (
          <BorrowButton
            bookId={book.id}
            isAvailable={book.isAvailable}
            onBorrow={handleBorrow}
          />
        )}
      />
    </div>
  );
}

export default Books;

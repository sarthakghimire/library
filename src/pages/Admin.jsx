import { useState } from "react";
import {
  useBooks,
  useAddBook,
  useRemoveBook,
  useUpdateBookStatus,
} from "../hooks/useBooks";
import { getFromLocalStorage } from "../utils/localStorage";
import toast from "react-hot-toast";

function Admin() {
  const { data: books, isLoading, error } = useBooks();
  const { mutate: addBook } = useAddBook();
  const { mutate: removeBook } = useRemoveBook();
  const { mutate: updateBookStatus } = useUpdateBookStatus();
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    category: "",
    language: "",
  });
  const borrowedBooks = getFromLocalStorage("borrowedBooks", []);

  const handleAddBook = (e) => {
    e.preventDefault();
    addBook(newBook, {
      onSuccess: () => {
        toast.success("Book added successfully!");
        setNewBook({ title: "", author: "", category: "", language: "" });
      },
      onError: () => toast.error("Failed to add book."),
    });
  };

  const handleRemoveBook = (bookId) => {
    removeBook(bookId, {
      onSuccess: () => toast.success("Book removed successfully!"),
      onError: () => toast.error("Failed to remove book."),
    });
  };

  const handleToggleStatus = (bookId, isAvailable) => {
    updateBookStatus(
      { bookId, isAvailable: !isAvailable },
      {
        onSuccess: () =>
          toast.success(
            `Book marked as ${isAvailable ? "available" : "unavailable"}!`
          ),
        onError: () => toast.error("Failed to update status."),
      }
    );
  };

  if (isLoading) return <div className="text-center p-4">Loading...</div>;
  if (error)
    return (
      <div className="text-center p-4 text-red-500">Error: {error.message}</div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Admin Dashboard</h1>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Add New Book</h2>
        <form
          onSubmit={handleAddBook}
          className="grid gap-4 sm:grid-cols-2 bg-white p-4 rounded shadow"
        >
          <input
            type="text"
            placeholder="Title"
            value={newBook.title}
            onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            className="p-2 border rounded"
            required
          />
          <input
            type="text"
            placeholder="Author"
            value={newBook.author}
            onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            className="p-2 border rounded"
            required
          />
          <select
            value={newBook.category}
            onChange={(e) =>
              setNewBook({ ...newBook, category: e.target.value })
            }
            className="p-2 border rounded"
            required
          >
            <option value="">Select Category</option>
            <option value="Fiction">Fiction</option>
            <option value="Poetry">Poetry</option>
            <option value="Non-Fiction">Non-Fiction</option>
          </select>
          <select
            value={newBook.language}
            onChange={(e) =>
              setNewBook({ ...newBook, language: e.target.value })
            }
            className="p-2 border rounded"
            required
          >
            <option value="">Select Language</option>
            <option value="English">English</option>
            <option value="Nepali">Nepali</option>
          </select>
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Add Book
          </button>
        </form>
      </div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Borrowed Books</h2>
        <ul className="bg-white p-4 rounded shadow">
          {borrowedBooks.length ? (
            borrowedBooks.map((borrow, index) => {
              const book = books.find((b) => b.id === borrow.bookId);
              return (
                <li key={index} className="py-2">
                  {book
                    ? `${book.title} by ${book.author} (Borrowed by User ${
                        borrow.userId
                      }, Return by ${new Date(
                        borrow.returnDate
                      ).toLocaleDateString()})`
                    : "Unknown Book"}
                </li>
              );
            })
          ) : (
            <li>No books borrowed.</li>
          )}
        </ul>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Manage Books</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {books.map((book) => (
            <li
              key={book.id}
              className="bg-white p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">
                  {book.title} by {book.author}
                </p>
                <p className="text-sm text-gray-600">
                  {book.category} ({book.language}) -{" "}
                  {book.isAvailable ? "Available" : "Unavailable"}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleToggleStatus(book.id, book.isAvailable)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 transition"
                >
                  Toggle Status
                </button>
                <button
                  onClick={() => handleRemoveBook(book.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Admin;

import axios from "axios";
import {
  getFromLocalStorage,
  saveToLocalStorage,
} from "./../utils/localStorage.js";

export const fetchBooks = async () => (await axios.get("/books.json")).data;

export const borrowBook = (bookId, userId) => {
  const borrowed = getFromLocalStorage("borrowedBooks", []);
  const returnDate = new Date();
  returnDate.setDate(returnDate.getDate() + 14);
  saveToLocalStorage("borrowedBooks", [
    ...borrowed,
    { bookId, userId, returnDate: returnDate.toISOString() },
  ]);
};

export const addBook = (book) => {
  const books = getFromLocalStorage("books", []);
  saveToLocalStorage("books", [
    ...books,
    { ...book, id: Date.now(), isAvailable: true },
  ]);
};

export const removeBook = (bookId) => {
  const books = getFromLocalStorage("books", []);
  saveToLocalStorage(
    "books",
    books.filter((book) => book.id !== bookId)
  );
};

export const updateBookStatus = (bookId, isAvailable) => {
  const books = getFromLocalStorage("books", []);
  saveToLocalStorage(
    "books",
    books.map((book) => (book.id === bookId ? { ...book, isAvailable } : book))
  );
};

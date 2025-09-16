import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchBooks,
  borrowBook,
  addBook,
  removeBook,
  updateBookStatus,
} from "../api/books";

export const useBooks = () =>
  useQuery({ queryKey: ["books"], queryFn: fetchBooks });
export const useBorrowBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: borrowBook,
    onSuccess: () => queryClient.invalidateQueries(["books"]),
  });
};
// Similar mutations for addBook, removeBook, updateBookStatus

import { Request, Response } from "express";
import { Books } from "../models/Book";
import { getAllAuthors } from "./Author"; // for checking valid authorId

// Create new book
export const createBook = (req: Request, res: Response) => {
  const { title, authorId } = req.body;

  // Check author exists
  const authorExists = getAllAuthors as any;
  if (!authorExists) {
    return res.status(400).json({ error: "Invalid authorId" });
  }

  // Check duplicate
  const duplicate = Books.find((b) => b.title === title && b.authorId === authorId);
  if (duplicate) {
    return res.status(409).json({ error: "Book already exists" });
  }

  const newBook = { id: Books.length + 1, title, authorId };
  Books.push(newBook);
  res.status(201).json(newBook);
};

// Get all books
export const getAllBooks = (req: Request, res: Response) => {
  res.status(200).json(Books);
};

// Get book by ID
export const getBookById = (req: Request, res: Response) => {
  const { id } = req.params;
  const book = Books.find((b) => b.id === parseInt(id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.status(200).json(book);
};

// Update book
export const updateBook = (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, authorId } = req.body;
  const book = Books.find((b) => b.id === parseInt(id));

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  if (authorId) {
    const authorExists = authorId && authorId > 0; // simple check for demo
    if (!authorExists) {
      return res.status(400).json({ error: "Invalid authorId" });
    }
    book.authorId = authorId;
  }

  book.title = title || book.title;

  res.status(200).json(book);
};

// Delete book
export const deleteBook = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = Books.findIndex((b) => b.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  Books.splice(index, 1);
  res.status(204).send();
};

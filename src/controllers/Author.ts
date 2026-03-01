import { Request, Response } from "express";
import { Books } from "../models/Book";

let Authors = [
  { id: 1, name: "Chris", surname: "Motau" },
];

// Get all authors
export const getAllAuthors = (req: Request, res: Response) => {
  res.status(200).json(Authors);
};

// Get author by ID
export const getAuthorById = (req: Request, res: Response) => {
  const { id } = req.params;
  const author = Authors.find((author) => author.id === parseInt(id));

  if (!author) {
    return res.status(404).json({ error: "Author not found" });
  }
  res.status(200).json(author);
};

// Create author
export const createAuthor = (req: Request, res: Response) => {
  const { name, surname } = req.body;
  const newAuthor = { id: Authors.length + 1, name, surname };

  Authors.push(newAuthor);
  res.status(201).json(newAuthor);
};

// Update author
export const updateAuthor = (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, surname } = req.body;
  const author = Authors.find((a) => a.id === parseInt(id));

  if (!author) {
    return res.status(404).json({ error: "Author not found" });
  }

  author.name = name || author.name;
  author.surname = surname || author.surname;

  res.status(200).json(author);
};

// Delete author
export const deleteAuthor = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = Authors.findIndex((a) => a.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: "Author not found" });
  }

  Authors.splice(index, 1);
  res.status(204).send();
};

// Get books by author
export const getBooksByAuthor = (req: Request, res: Response) => {
  const { id } = req.params;
  const author = Authors.find((a) => a.id === parseInt(id));

  if (!author) {
    return res.status(404).json({ error: "Author not found" });
  }

  const authorBooks = Books.filter((b) => b.authorId === parseInt(id));
  res.status(200).json(authorBooks);
};

import { Router, Request, Response } from "express";
import { body, param, validationResult } from "express-validator";
import {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} from "../controllers/Book";

const router = Router();

const validate = (req: Request, res: Response, next: any) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get("/", getAllBooks);

router.get("/:id", [param("id").isInt()], validate, getBookById);

router.post(
  "/",
  [body("title").notEmpty(), body("authorId").isInt()],
  validate,
  createBook
);

router.put(
  "/:id",
  [param("id").isInt(), body("title").optional(), body("authorId").optional().isInt()],
  validate,
  updateBook
);

router.delete("/:id", [param("id").isInt()], validate, deleteBook);

export default router;

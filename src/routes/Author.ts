import { Router, Request, Response } from "express";
import { body, param, validationResult } from "express-validator";
import {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
  getBooksByAuthor,
} from "../controllers/Author";

const router = Router();

const validate = (req: Request, res: Response, next: any) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get("/", getAllAuthors);

router.get("/:id",
  [param("id").isInt().withMessage("ID must be an integer")],
  validate,
  getAuthorById
);

router.post(
  "/",
  [body("name").notEmpty(), body("surname").notEmpty()],
  validate,
  createAuthor
);

router.put(
  "/:id",
  [param("id").isInt(), body("name").optional(), body("surname").optional()],
  validate,
  updateAuthor
);

router.delete("/:id",
  [param("id").isInt()],
  validate,
  deleteAuthor
);

router.get("/:id/books",
  [param("id").isInt()],
  validate,
  getBooksByAuthor
);

export default router;

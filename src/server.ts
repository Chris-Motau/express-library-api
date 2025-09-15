import express, { Express } from "express";
import { loggerMiddleware } from "./middleware/logger";
import authorRoutes from "./routes/Author";
import bookRoutes from "./routes/Book";
import { notFoundHandler, errorHandler } from "./middleware/error";

const app: Express = express();
const PORT = process.env.PORT || 9000;

// Middleware
app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use("/v1/authors", authorRoutes);
app.use("/v1/books", bookRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

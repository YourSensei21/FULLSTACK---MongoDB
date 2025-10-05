import express from "express";
import {
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProductById,
  deleteProductById,
} from "./controllers/product.controller.js";
import connectDb from "./db/config.js";

const app = express();
app.use(express.json());

// connect to MongoDB
connectDb();

// routes
app.get("/products", fetchProducts);
app.get("/products/:id", fetchProductById);
app.post("/products", createProduct);
app.patch("/products/:id", updateProductById);
app.delete("/products/:id", deleteProductById);

app.listen(3000, () => {
  console.log("Server started on port 3000");
});

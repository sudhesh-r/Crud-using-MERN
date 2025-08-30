import express from "express";

import {
  readItem,
  createItem,
  updateItem,
  deleteItem,
} from "../controller/todoItems.controller.js";

const router = express.Router();

// READ
router.get("/", readItem);
// CREATE
router.post("/", createItem);
// UPDATE
router.put("/:id", updateItem);
// DELETE
router.delete("/:id", deleteItem);

export default router;

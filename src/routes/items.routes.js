import { Router } from "express";

import {
  createItem,
  deleteItem,
  getItem,
  listItems,
  updateItem
} from "../controllers/items.controller.js";

const router = Router();

router.get("/", listItems);
router.get("/:id", getItem);
router.post("/", createItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

export default router;

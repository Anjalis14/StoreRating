import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createStore, getStores, deleteStore } from "../controllers/storeController.js";
const router = Router();

router.get("/", getStores);
router.post("/", protect, createStore);
router.delete("/:id", protect, deleteStore);

export default router;

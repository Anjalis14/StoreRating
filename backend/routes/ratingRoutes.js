import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { addOrUpdateRating, getRatingsForStore } from "../controllers/ratingController.js";
const router = Router();

router.post("/", protect, addOrUpdateRating);
router.get("/:storeId", getRatingsForStore);

export default router;

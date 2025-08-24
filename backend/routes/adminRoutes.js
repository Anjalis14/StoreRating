import { Router } from "express";
import { protect, roleCheck } from "../middleware/authMiddleware.js";
import { listUsers, deleteUser, listStores } from "../controllers/adminController.js";
const router = Router();

router.use(protect, roleCheck(["admin"]));
router.get("/users", listUsers);
router.delete("/users/:id", deleteUser);
router.get("/stores", listStores);

export default router;

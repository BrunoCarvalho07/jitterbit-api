import express from "express";
import { createOrder, getOrder, listOrders, updateOrder, deleteOrder } from "../controllers/orderController.js";

const router = express.Router();

router.post("/order", createOrder);
router.get("/order/:id", getOrder);
router.get("/order/list", listOrders);
router.put("/order/:id", updateOrder);
router.delete("/order/:id", deleteOrder);

export default router;
import Order from "../models/Order.js";
import { mapOrder } from "../utils/mapper.js";

export const createOrder = async (req, res) => {
    try {
        const orderMapped = mapOrder(req.body);
        const newOrder = await Order.create(orderMapped);
        return res.status(201).json(newOrder);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao criar pedido", details: error.message });
    }
};

export const getOrder = async (req, res) => {
    try {
        const order = await Order.findOne({ orderId: req.params.id });
        if (!order) return res.status(404).json({ error: "Pedido não encontrado" });
        return res.status(200).json(order);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao buscar pedido" });
    }
};

export const listOrders = async (req, res) => {
    const orders = await Order.find();
    return res.status(200).json(orders);
};

export const updateOrder = async (req, res) => {
    try {
        const updated = await Order.findOneAndUpdate(
            { orderId: req.params.id },
            mapOrder(req.body),
            { new: true }
        );
        if (!updated) return res.status(404).json({ error: "Pedido não encontrado" });
        return res.status(200).json(updated);
    } catch (error) {
        return res.status(500).json({ error: "Erro ao atualizar pedido" });
    }
};

export const deleteOrder = async (req, res) => {
    try {
        const deleted = await Order.findOneAndDelete({ orderId: req.params.id });
        if (!deleted) return res.status(404).json({ error: "Pedido não encontrado" });
        return res.status(200).json({ message: "Pedido deletado com sucesso" });
    } catch (error) {
        return res.status(500).json({ error: "Erro ao deletar pedido" });
    }
};
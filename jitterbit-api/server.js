import express from "express";
import cors from "cors";
import { connectDB } from "./src/config/database.js";
import orderRoutes from "./src/routes/orderRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

app.use("/", orderRoutes);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
